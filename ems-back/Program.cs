using Microsoft.EntityFrameworkCore;
using ems_back.Data;

var builder = WebApplication.CreateBuilder(args);

// 🔹 Add MySQL connection string
var connectionString = "server=localhost;port=3306;database=emsdb;user=root;password=ems123";

// 🔹 Register DbContext with MySQL
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseMySQL(connectionString));

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();
app.Run();
