
USE ViettelDataBase;
GO

SET NOCOUNT ON;
SET XACT_ABORT ON;

BEGIN TRY
    BEGIN TRANSACTION;

    PRINT N'Bat dau migration ViettelDataBase...';

    -- ==========================================
    -- 1. KIEM TRA CAC BANG NEN TANG
    -- ==========================================

    IF OBJECT_ID(N'dbo.Users', N'U') IS NULL
        THROW 50001, N'Thieu bang Users. Dung migration va kiem tra database.', 1;

    IF OBJECT_ID(N'dbo.Categories', N'U') IS NULL
        THROW 50002, N'Thieu bang Categories. Dung migration va kiem tra database.', 1;

    IF OBJECT_ID(N'dbo.Products', N'U') IS NULL
        THROW 50003, N'Thieu bang Products. Dung migration va kiem tra database.', 1;

    -- ==========================================
    -- 2. BO SUNG CAC COT OTP CHO USERS
    -- ==========================================

    IF COL_LENGTH(N'dbo.Users', N'otp') IS NULL
        ALTER TABLE dbo.Users ADD otp NVARCHAR(6) NULL;

    IF COL_LENGTH(N'dbo.Users', N'otpExpires') IS NULL
        ALTER TABLE dbo.Users ADD otpExpires DATETIME NULL;

    -- ==========================================
    -- 3. BO SUNG THONG TIN GOI CUOC CHO PRODUCTS
    -- ==========================================

    IF COL_LENGTH(N'dbo.Products', N'isPackage') IS NULL
    BEGIN
        ALTER TABLE dbo.Products
        ADD isPackage BIT NOT NULL
            CONSTRAINT DF_Products_isPackage DEFAULT (0) WITH VALUES;
    END;

    IF COL_LENGTH(N'dbo.Products', N'packageType') IS NULL
        ALTER TABLE dbo.Products ADD packageType NVARCHAR(20) NULL;

    IF COL_LENGTH(N'dbo.Products', N'packageGroup') IS NULL
        ALTER TABLE dbo.Products ADD packageGroup NVARCHAR(20) NULL;

    IF COL_LENGTH(N'dbo.Products', N'durationDays') IS NULL
        ALTER TABLE dbo.Products ADD durationDays INT NULL;

    IF COL_LENGTH(N'dbo.Products', N'durationLabel') IS NULL
        ALTER TABLE dbo.Products ADD durationLabel NVARCHAR(50) NULL;

    IF COL_LENGTH(N'dbo.Products', N'dataInfo') IS NULL
        ALTER TABLE dbo.Products ADD dataInfo NVARCHAR(500) NULL;

    IF COL_LENGTH(N'dbo.Products', N'smsInfo') IS NULL
        ALTER TABLE dbo.Products ADD smsInfo NVARCHAR(500) NULL;

    IF COL_LENGTH(N'dbo.Products', N'callInfo') IS NULL
        ALTER TABLE dbo.Products ADD callInfo NVARCHAR(500) NULL;

    IF COL_LENGTH(N'dbo.Products', N'benefits') IS NULL
        ALTER TABLE dbo.Products ADD benefits NVARCHAR(1000) NULL;

    IF COL_LENGTH(N'dbo.Products', N'displayOrder') IS NULL
    BEGIN
        ALTER TABLE dbo.Products
        ADD displayOrder INT NOT NULL
            CONSTRAINT DF_Products_displayOrder DEFAULT (0) WITH VALUES;
    END;

    -- ==========================================
    -- 4. RANG BUOC DU LIEU GOI CUOC
    -- ==========================================

    IF NOT EXISTS (
        SELECT 1
        FROM sys.check_constraints
        WHERE parent_object_id = OBJECT_ID(N'dbo.Products')
          AND name = N'CK_Products_packageType'
    )
    BEGIN
        ALTER TABLE dbo.Products
        ADD CONSTRAINT CK_Products_packageType
        CHECK (
            packageType IS NULL OR
            packageType IN ('4G5G', '5G', 'HOT', 'DCOM', 'ROAMING')
        );
    END;

    IF NOT EXISTS (
        SELECT 1
        FROM sys.check_constraints
        WHERE parent_object_id = OBJECT_ID(N'dbo.Products')
          AND name = N'CK_Products_packageGroup'
    )
    BEGIN
        ALTER TABLE dbo.Products
        ADD CONSTRAINT CK_Products_packageGroup
        CHECK (
            packageGroup IS NULL OR
            packageGroup IN ('OTHER', '30D', 'LONG')
        );
    END;

    -- ==========================================
    -- 5. TAO SUBSCRIBERNUMBERS NEU CHUA CO
    -- ==========================================

    IF OBJECT_ID(N'dbo.SubscriberNumbers', N'U') IS NULL
    BEGIN
        CREATE TABLE dbo.SubscriberNumbers (
            id INT IDENTITY(1,1) PRIMARY KEY,
            phone NVARCHAR(10) NOT NULL UNIQUE,
            fullName NVARCHAR(100) NULL,
            status NVARCHAR(20) NOT NULL
                CONSTRAINT DF_SubscriberNumbers_status DEFAULT 'active',
            createdAt DATETIME2 NOT NULL
                CONSTRAINT DF_SubscriberNumbers_createdAt DEFAULT SYSDATETIME(),

            CONSTRAINT CK_SubscriberNumbers_status
                CHECK (status IN ('active', 'blocked'))
        );
    END;

    -- ==========================================
    -- 6. TAO ORDERS NEU CHUA CO
    -- ==========================================

    IF OBJECT_ID(N'dbo.Orders', N'U') IS NULL
    BEGIN
        CREATE TABLE dbo.Orders (
            id INT IDENTITY(1,1) PRIMARY KEY,
            userId INT NOT NULL,
            totalAmount DECIMAL(18,2) NOT NULL,
            status NVARCHAR(50) NOT NULL
                CONSTRAINT DF_Orders_status DEFAULT 'pending',
            address NVARCHAR(500) NOT NULL,
            phone NVARCHAR(15) NOT NULL,
            createdAt DATETIME2 NOT NULL
                CONSTRAINT DF_Orders_createdAt DEFAULT SYSDATETIME(),

            CONSTRAINT FK_Orders_Users
                FOREIGN KEY (userId) REFERENCES dbo.Users(id),

            CONSTRAINT CK_Orders_totalAmount
                CHECK (totalAmount >= 0),

            CONSTRAINT CK_Orders_status
                CHECK (status IN (
                    'pending', 'confirmed', 'shipping',
                    'completed', 'cancelled'
                ))
        );
    END;

    -- ==========================================
    -- 7. TAO ORDERITEMS NEU CHUA CO
    -- ==========================================

    IF OBJECT_ID(N'dbo.OrderItems', N'U') IS NULL
    BEGIN
        CREATE TABLE dbo.OrderItems (
            id INT IDENTITY(1,1) PRIMARY KEY,
            orderId INT NOT NULL,
            productId INT NOT NULL,
            quantity INT NOT NULL,
            price DECIMAL(18,2) NOT NULL,

            CONSTRAINT FK_OrderItems_Orders
                FOREIGN KEY (orderId)
                REFERENCES dbo.Orders(id)
                ON DELETE CASCADE,

            CONSTRAINT FK_OrderItems_Products
                FOREIGN KEY (productId)
                REFERENCES dbo.Products(id),

            CONSTRAINT CK_OrderItems_quantity
                CHECK (quantity > 0),

            CONSTRAINT CK_OrderItems_price
                CHECK (price >= 0)
        );
    END;

    -- ==========================================
    -- 8. TAO PACKAGE REGISTRATIONS NEU CHUA CO
    -- ==========================================

    IF OBJECT_ID(N'dbo.PackageRegistrations', N'U') IS NULL
    BEGIN
        CREATE TABLE dbo.PackageRegistrations (
            id INT IDENTITY(1,1) PRIMARY KEY,
            phone NVARCHAR(10) NOT NULL,
            productId INT NOT NULL,
            status NVARCHAR(20) NOT NULL
                CONSTRAINT DF_PackageRegistrations_status DEFAULT 'success',
            createdAt DATETIME2 NOT NULL
                CONSTRAINT DF_PackageRegistrations_createdAt DEFAULT SYSDATETIME(),

            CONSTRAINT FK_PackageRegistrations_Products
                FOREIGN KEY (productId)
                REFERENCES dbo.Products(id),

            CONSTRAINT CK_PackageRegistrations_status
                CHECK (status IN ('success', 'cancelled'))
        );
    END;

    -- ==========================================
    -- 9. HOAN TAT
    -- ==========================================

    COMMIT TRANSACTION;

    PRINT N'Migration hoan tat thanh cong!';
    PRINT N'Du lieu hien tai duoc giu nguyen.';

END TRY
BEGIN CATCH

    IF @@TRANCOUNT > 0
        ROLLBACK TRANSACTION;

    PRINT N'Migration that bai. Da rollback cac thay doi trong transaction.';
    THROW;

END CATCH;
GO

-- ==========================================
-- 10. KIEM TRA CAC BANG VA COT
-- ==========================================

SELECT
    DB_NAME() AS CurrentDatabase,
    t.name AS TableName
FROM sys.tables t
WHERE t.name IN (
    'Users',
    'Categories',
    'Products',
    'Orders',
    'OrderItems',
    'SubscriberNumbers',
    'PackageRegistrations'
)
ORDER BY t.name;

SELECT
    COLUMN_NAME,
    DATA_TYPE,
    IS_NULLABLE
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = 'Products'
ORDER BY ORDINAL_POSITION;

SELECT * FROM dbo.SubscriberNumbers;
SELECT * FROM dbo.PackageRegistrations;
SELECT * FROM dbo.Products;
