using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Microsoft.EntityFrameworkCore;
using Backend.Data;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

// register MVC controllers for the API endpoints
builder.Services.AddControllers();

builder.Services.AddEndpointsApiExplorer();

// enable swagger so the API can be tested in the browser during development
builder.Services.AddSwaggerGen();

// allow the next.js frontend to call this API from a different port
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy
            .AllowAnyOrigin()
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var key = Encoding.UTF8.GetBytes("super-secret-jwt-key-12345-for-learning-abcde");

// validate jwt tokens sent by the frontend in the Authorization header
builder.Services
    .AddAuthentication(
        JwtBearerDefaults.AuthenticationScheme
    )
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters =
            new TokenValidationParameters
            {
                ValidateIssuer = false,
                ValidateAudience = false,
                ValidateLifetime = true,
                ValidateIssuerSigningKey = true,

                IssuerSigningKey =
                    new SymmetricSecurityKey(
                        key
                    )
            };
    });

builder.Services.AddAuthorization();

builder.Services.AddDbContext<AppDbContext>(
    options => options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection"))
);

var app = builder.Build();

// swagger is always enabled since this just a small project
app.UseSwagger();

app.UseSwaggerUI();

// CORS runs before authentication and authorization
app.UseCors();

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.Run();
