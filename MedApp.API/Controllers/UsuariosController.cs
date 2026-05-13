using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MedApp.API.Models;

namespace MedApp.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsuariosController : ControllerBase
    {
        private readonly MedAppDbContext _context;

        public UsuariosController(MedAppDbContext context)
        {
            _context = context;
        }

        // GET: api/Usuarios
        [HttpGet]
        public async Task<ActionResult<IEnumerable<object>>> GetUsuarios()
        {
            // No devolvemos PasswordKey por seguridad
            return await _context.LoginUsers
                .Select(u => new { u.Id, u.UserName, u.Roles, u.Activo })
                .ToListAsync<object>();
        }

        // POST: api/Usuarios
        [HttpPost]
        public async Task<IActionResult> PostUsuario([FromBody] CreateUserRequest request)
        {
            if (await _context.LoginUsers.AnyAsync(u => u.UserName == request.UserName))
                return Conflict(new { message = "El nombre de usuario ya existe." });

            var usuario = new LoginUser
            {
                UserName = request.UserName,
                PasswordKey = BCrypt.Net.BCrypt.HashPassword(request.Password),
                Roles = request.Roles,
                Activo = true
            };

            _context.LoginUsers.Add(usuario);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetUsuario", new { id = usuario.Id },
                new { usuario.Id, usuario.UserName, usuario.Roles, usuario.Activo });
        }

        // GET: api/Usuarios/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetUsuario(int id)
        {
            var usuario = await _context.LoginUsers.FindAsync(id);
            if (usuario == null) return NotFound();

            return Ok(new { usuario.Id, usuario.UserName, usuario.Roles, usuario.Activo });
        }

        // PUT: api/Usuarios/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutUsuario(int id, [FromBody] UpdateUserRequest request)
        {
            var usuario = await _context.LoginUsers.FindAsync(id);
            if (usuario == null) return NotFound();

            if (!string.IsNullOrEmpty(request.Roles))
                usuario.Roles = request.Roles;

            if (request.Activo.HasValue)
                usuario.Activo = request.Activo.Value;

            if (!string.IsNullOrEmpty(request.NewPassword))
                usuario.PasswordKey = BCrypt.Net.BCrypt.HashPassword(request.NewPassword);

            await _context.SaveChangesAsync();
            return Ok(new { usuario.Id, usuario.UserName, usuario.Roles, usuario.Activo });
        }

    }

    public class CreateUserRequest
    {
        public string UserName { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
        public string Roles { get; set; } = "Medico";
    }

    public class UpdateUserRequest
    {
        public string? Roles { get; set; }
        public bool? Activo { get; set; }
        public string? NewPassword { get; set; }
    }
}
