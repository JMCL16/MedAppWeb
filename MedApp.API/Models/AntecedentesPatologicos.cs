using System;
using System.Collections.Generic;

namespace MedApp.API.Models;

public partial class AntecedentesPatologicos
{
    public int Id { get; set; }

    public int PacienteId { get; set; }

    public string Antecedente { get; set; } = null!;

    public DateTime? FechaRegistro { get; set; }

    public virtual Paciente Paciente { get; set; } = null!;
}
