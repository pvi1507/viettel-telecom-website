IF DB_ID(N'ViettelDB') IS NULL CREATE DATABASE ViettelDB;
GO
USE ViettelDB;
GO
IF OBJECT_ID('dbo.OrderItems','U') IS NOT NULL DROP TABLE dbo.OrderItems;
IF OBJECT_ID('dbo.Orders','U') IS NOT NULL DROP TABLE dbo.Orders;
IF OBJECT_ID('dbo.Products','U') IS NOT NULL DROP TABLE dbo.Products;
IF OBJECT_ID('dbo.Categories','U') IS NOT NULL DROP TABLE dbo.Categories;
IF OBJECT_ID('dbo.Users','U') IS NOT NULL DROP TABLE dbo.Users;
GO
CREATE TABLE dbo.Users (
 id INT IDENTITY(1,1) PRIMARY KEY, fullName NVARCHAR(100) NOT NULL,
 email NVARCHAR(150) NOT NULL UNIQUE, password NVARCHAR(255) NOT NULL,
 phone NVARCHAR(15) NULL, role NVARCHAR(20) NOT NULL CONSTRAINT DF_Users_role DEFAULT 'user',
 createdAt DATETIME2 NOT NULL CONSTRAINT DF_Users_createdAt DEFAULT SYSDATETIME(),
 CONSTRAINT CK_Users_role CHECK (role IN ('user','admin'))
);
CREATE TABLE dbo.Categories (
 id INT IDENTITY(1,1) PRIMARY KEY, name NVARCHAR(100) NOT NULL,
 slug NVARCHAR(100) NOT NULL UNIQUE, description NVARCHAR(500) NULL
);
CREATE TABLE dbo.Products (
 id INT IDENTITY(1,1) PRIMARY KEY, name NVARCHAR(200) NOT NULL,
 description NVARCHAR(MAX) NULL, price DECIMAL(18,2) NOT NULL CHECK(price >= 0),
 imageUrl NVARCHAR(500) NULL, stock INT NOT NULL CONSTRAINT DF_Products_stock DEFAULT 0 CHECK(stock >= 0),
 categoryId INT NOT NULL, createdAt DATETIME2 NOT NULL CONSTRAINT DF_Products_createdAt DEFAULT SYSDATETIME(),
 CONSTRAINT FK_Products_Categories FOREIGN KEY(categoryId) REFERENCES dbo.Categories(id)
);
CREATE TABLE dbo.Orders (
 id INT IDENTITY(1,1) PRIMARY KEY, userId INT NOT NULL,
 totalAmount DECIMAL(18,2) NOT NULL CHECK(totalAmount >= 0),
 status NVARCHAR(50) NOT NULL CONSTRAINT DF_Orders_status DEFAULT 'pending',
 address NVARCHAR(500) NOT NULL, phone NVARCHAR(15) NOT NULL,
 createdAt DATETIME2 NOT NULL CONSTRAINT DF_Orders_createdAt DEFAULT SYSDATETIME(),
 CONSTRAINT FK_Orders_Users FOREIGN KEY(userId) REFERENCES dbo.Users(id),
 CONSTRAINT CK_Orders_status CHECK(status IN ('pending','confirmed','shipping','completed','cancelled'))
);
CREATE TABLE dbo.OrderItems (
 id INT IDENTITY(1,1) PRIMARY KEY, orderId INT NOT NULL, productId INT NOT NULL,
 quantity INT NOT NULL CHECK(quantity > 0), price DECIMAL(18,2) NOT NULL CHECK(price >= 0),
 CONSTRAINT FK_OrderItems_Orders FOREIGN KEY(orderId) REFERENCES dbo.Orders(id) ON DELETE CASCADE,
 CONSTRAINT FK_OrderItems_Products FOREIGN KEY(productId) REFERENCES dbo.Products(id)
);
GO
INSERT INTO dbo.Categories(name,slug,description) VALUES
(N'Di động','di-dong',N'SIM, gói cước và dịch vụ di động'),
(N'Internet','internet',N'Internet cáp quang và thiết bị mạng'),
(N'Truyền hình','truyen-hinh',N'Dịch vụ truyền hình và giải trí'),
(N'Thiết bị','thiet-bi',N'Thiết bị viễn thông chính hãng');
INSERT INTO dbo.Products(name,description,price,imageUrl,stock,categoryId) VALUES
(N'SIM Viettel 4G',N'SIM Viettel hỗ trợ 4G/5G, kích hoạt theo quy định hiện hành.',50000,N'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=900',100,1),
(N'Gói data V90B',N'Gói data di động theo chu kỳ; kiểm tra điều kiện áp dụng trước khi đăng ký.',90000,N'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900',100,1),
(N'Gói data 5G',N'Tham khảo các lựa chọn data tốc độ cao dành cho thuê bao đủ điều kiện.',120000,N'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=900',100,1),
(N'Internet cáp quang',N'Giải pháp internet gia đình. Giá hiển thị mang tính minh họa, cần xác nhận theo địa chỉ.',180000,N'https://images.unsplash.com/photo-1606904825846-647eb07f5be2?w=900',50,2),
(N'Router Wi-Fi 6',N'Bộ định tuyến Wi-Fi 6 cho gia đình và văn phòng nhỏ.',790000,N'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=900',25,4),
(N'Bộ phát Wi-Fi Mesh',N'Mở rộng vùng phủ sóng Wi-Fi trong nhà.',1290000,N'https://images.unsplash.com/photo-1633113214698-485cdb2b2f8b?w=900',20,4),
(N'Gói truyền hình TV360',N'Dịch vụ giải trí truyền hình; nội dung và giá có thể thay đổi theo gói.',60000,N'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=900',100,3),
(N'Android TV Box',N'Thiết bị giải trí dành cho TV tương thích.',990000,N'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=900',15,4),
(N'Camera Wi-Fi',N'Camera giám sát kết nối Wi-Fi cho gia đình.',650000,N'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?w=900',30,4),
(N'Gói Internet + TV',N'Gói dịch vụ kết hợp internet và truyền hình, cần tư vấn điều kiện lắp đặt.',250000,N'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900',50,2);
GO
-- Admin seed uses a bcrypt hash for Admin@123. Change this password after first login.
INSERT INTO dbo.Users(fullName,email,password,phone,role) VALUES
(N'Viettel Administrator',N'admin@viettel.com',N'$2a$10$Z1.Odb5tjAs94NSPp8HmqecmdVwYfAiKX55uHPCHjofYZ/VtsalVa',N'0900000000',N'admin');
GO
