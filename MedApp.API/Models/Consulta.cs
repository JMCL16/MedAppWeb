using System;
using System.Collections.Generic;

namespace MedApp.API.Models;

public partial class Consulta
{
    public int IdConsulta { get; set; }

    public int PacienteId { get; set; }

    public DateTime FechaConsulta { get; set; }

    public string? Diagnostico { get; set; }

    public string? Tratamiento { get; set; }

    public virtual Paciente Paciente { get; set; } = null!;
}
