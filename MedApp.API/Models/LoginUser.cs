using System;
using System.Collections.Generic;

namespace MedApp.API.Models;

public partial class LoginUser
{
    public int Id { get; set; }

    public string? UserName { get; set; }

    public string? PasswordKey { get; set; }

    public string? Roles { get; set; }

    public bool? Activo { get; set; }

    public virtual ICollection<Paciente> Pacientes { get; set; } = new List<Paciente>();
}
