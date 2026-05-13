using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MedApp.API.Models;

namespace MedApp.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ConsultasController : ControllerBase
    {
        private readonly MedAppDbContext _context;

        public ConsultasController(MedAppDbContext context)
        {
            _context = context;
        }

        // GET: api/Consultas/Paciente/5
        [HttpGet("Paciente/{pacienteId}")]
        public async Task<ActionResult<IEnumerable<Consulta>>> GetConsultasPorPaciente(int pacienteId)
        {
            return await _context.Consulta
                .Where(c => c.PacienteId == pacienteId)
                .OrderByDescending(c => c.FechaConsulta)
                .ToListAsync();
        }

        // POST: api/Consultas
        [HttpPost]
        public async Task<IActionResult> PostConsulta([FromBody] CreateConsultaRequest req)
        {
            if (!await _context.Pacientes.AnyAsync(p => p.Id == req.PacienteId))
                return BadRequest(new { message = "El paciente especificado no existe." });

            var consulta = new Consulta
            {
                PacienteId    = req.PacienteId,
                FechaConsulta = DateTime.Parse(req.FechaConsulta),
                Diagnostico   = req.Diagnostico,
                Tratamiento   = req.Tratamiento
            };

            _context.Consulta.Add(consulta);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetConsulta", new { id = consulta.IdConsulta },
                new { consulta.IdConsulta, consulta.PacienteId, consulta.FechaConsulta });
        }

        // GET: api/Consultas/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Consulta>> GetConsulta(int id)
        {
            var consulta = await _context.Consulta.FindAsync(id);
            if (consulta == null) return NotFound();
            return consulta;
        }
    }

    public class CreateConsultaRequest
    {
        public int PacienteId      { get; set; }
        public string FechaConsulta { get; set; } = string.Empty;
        public string? Diagnostico  { get; set; }
        public string? Tratamiento  { get; set; }
    }
}
