using System;
using System.Collections.Generic;

namespace MedApp.API.Models;

public partial class Paciente
{
    public int Id { get; set; }

    public string Cedula { get; set; } = null!;

    public string Nombre { get; set; } = null!;

    public string Apellido { get; set; } = null!;

    public DateOnly FechaNacimiento { get; set; }

    public int? Edad { get; set; }

    public string? Genero { get; set; }

    public string? Nacionalidad { get; set; }

    public string? Direccion { get; set; }

    public string? Ocupacion { get; set; }

    public string? Telefono { get; set; }

    public string? OperacionesPrevias { get; set; }

    public string? AntecedentesFamiliares { get; set; }

    public DateTime? FechaRegistro { get; set; }

    public int? UsuarioRegistro { get; set; }

    public bool? Activo { get; set; }

    public virtual ICollection<AntecedentesPatologicos> AntecedentesPatologicos { get; set; } = new List<AntecedentesPatologicos>();

    public virtual ICollection<Consulta> Consulta { get; set; } = new List<Consulta>();

    public virtual LoginUser? UsuarioRegistroNavigation { get; set; }
}
