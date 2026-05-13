using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MedApp.API.Models;

namespace MedApp.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PacientesController : ControllerBase
    {
        private readonly MedAppDbContext _context;

        public PacientesController(MedAppDbContext context)
        {
            _context = context;
        }

        // GET: api/Pacientes
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Paciente>>> GetPacientes([FromQuery] string? search)
        {
            var query = _context.Pacientes.Where(p => p.Activo != false).AsQueryable();

            if (!string.IsNullOrEmpty(search))
            {
                // Buscar tanto con guiones como sin ellos
                var searchClean = search.Replace("-", "");
                query = query.Where(p =>
                    p.Cedula.Contains(search) ||
                    p.Cedula.Replace("-", "").Contains(searchClean) ||
                    p.Nombre.Contains(search) ||
                    p.Apellido.Contains(search) ||
                    (p.Nombre + " " + p.Apellido).Contains(search));
            }

            return await query.ToListAsync();
        }

        // GET: api/Pacientes/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Paciente>> GetPaciente(int id)
        {
            var paciente = await _context.Pacientes
                                         .Include(p => p.AntecedentesPatologicos)
                                         .FirstOrDefaultAsync(p => p.Id == id);

            if (paciente == null) return NotFound();

            return paciente;
        }

        // POST: api/Pacientes
        [HttpPost]
        public async Task<IActionResult> PostPaciente([FromBody] CreatePacienteRequest req)
        {
            // Validar cédula duplicada
            if (await _context.Pacientes.AnyAsync(p => p.Cedula == req.Cedula))
                return Conflict(new { message = "Ya existe un paciente registrado con esa cédula." });

            var paciente = new Paciente
            {
                Cedula              = req.Cedula,
                Nombre              = req.Nombre,
                Apellido            = req.Apellido,
                FechaNacimiento     = DateOnly.Parse(req.FechaNacimiento),
                Genero              = req.Genero,
                Nacionalidad        = req.Nacionalidad,
                Direccion           = req.Direccion,
                Ocupacion           = req.Ocupacion,
                Telefono            = req.Telefono,
                OperacionesPrevias  = req.OperacionesPrevias,
                AntecedentesFamiliares = req.AntecedentesFamiliares,
                Activo              = true
            };

            _context.Pacientes.Add(paciente);
            await _context.SaveChangesAsync();

            // Insertar antecedentes patológicos
            if (req.AntecedentesPatologicos != null && req.AntecedentesPatologicos.Count > 0)
            {
                foreach (var ant in req.AntecedentesPatologicos)
                {
                    _context.AntecedentesPatologicos.Add(new AntecedentesPatologicos
                    {
                        PacienteId   = paciente.Id,
                        Antecedente  = ant
                    });
                }
                await _context.SaveChangesAsync();
            }

            return CreatedAtAction("GetPaciente", new { id = paciente.Id },
                new { paciente.Id, paciente.Cedula, paciente.Nombre, paciente.Apellido });
        }
    }

    public class CreatePacienteRequest
    {
        public string Cedula               { get; set; } = string.Empty;
        public string Nombre               { get; set; } = string.Empty;
        public string Apellido             { get; set; } = string.Empty;
        public string FechaNacimiento      { get; set; } = string.Empty;
        public string? Genero              { get; set; }
        public string? Nacionalidad        { get; set; }
        public string? Direccion           { get; set; }
        public string? Ocupacion           { get; set; }
        public string? Telefono            { get; set; }
        public string? OperacionesPrevias  { get; set; }
        public string? AntecedentesFamiliares { get; set; }
        public List<string>? AntecedentesPatologicos { get; set; }
    }
}
