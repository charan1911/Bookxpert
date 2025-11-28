using Microsoft.AspNetCore.Mvc;
using ems_back.Data;
using ems_back.Models;

namespace ems_back.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SignupAPI : ControllerBase
    {
        private readonly AppDbContext _context;

        public SignupAPI(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public IActionResult Signup([FromBody] User user)
        {
            _context.Users.Add(user);
            _context.SaveChanges();

            Console.WriteLine($"New User: {user.Username}, {user.Gmail}");
            return Ok(new { message = "User registered successfully!", user });
        }
    }
}
