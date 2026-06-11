using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace Backend.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    [HttpPost("login")]
    public IActionResult Login(LoginRequest request)
    {
        // hardcoded credentials
        if (
            request.Username != "admin" ||
            request.Password != "123456"
        )
        {
            return Unauthorized();
        }

        var key = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes("super-secret-jwt-key-12345-for-learning-abcde")
        );

        var credentials =
            new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        // token stores the username and will expire after an hour
        var token = new JwtSecurityToken(
            claims:
            [
                new Claim(ClaimTypes.Name, request.Username)
            ],
            expires:
                DateTime.Now.AddHours(1),
            signingCredentials:
                credentials
        );

        return Ok(new
        {
            token = new JwtSecurityTokenHandler().WriteToken(token)
        });
    }
}

public class LoginRequest
{
    // username and password match the JSON sent from the login form
    public string Username { get; set; } = "";

    public string Password { get; set; } = "";
}
