using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MedApp.API.Models;

namespace MedApp.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardController : ControllerBase
    {
        private readonly MedAppDbContext _context;

        public DashboardController(MedAppDbContext context)
        {
            _context = context;
        }

        // GET: api/Dashboard/stats
        [HttpGet("stats")]
        public async Task<IActionResult> GetStats()
        {
            var today = DateTime.Today;

            var totalPacientes = await _context.Pacientes.CountAsync(p => p.Activo == true);
            var consultasHoy = await _context.Consulta
                .CountAsync(c => c.FechaConsulta >= today && c.FechaConsulta < today.AddDays(1));
            var totalConsultas = await _context.Consulta.CountAsync();

            var ultimasConsultas = await _context.Consulta
                .Include(c => c.Paciente)
                .OrderByDescending(c => c.FechaConsulta)
                .Take(5)
                .Select(c => new
                {
                    c.IdConsulta,
                    c.FechaConsulta,
                    c.Diagnostico,
                    Paciente = c.Paciente.Nombre + " " + c.Paciente.Apellido,
                    c.Paciente.Cedula
                })
                .ToListAsync();

            return Ok(new
            {
                totalPacientes,
                consultasHoy,
                totalConsultas,
                ultimasConsultas
            });
        }
    }
}
