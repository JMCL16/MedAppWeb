using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace MedApp.API.Models;

public partial class MedAppDbContext : DbContext
{
    public MedAppDbContext()
    {
    }

    public MedAppDbContext(DbContextOptions<MedAppDbContext> options)
        : base(options)
    {
    }

    public virtual DbSet<AntecedentesPatologicos> AntecedentesPatologicos { get; set; }

    public virtual DbSet<Consulta> Consulta { get; set; }

    public virtual DbSet<LoginUser> LoginUsers { get; set; }

    public virtual DbSet<Paciente> Pacientes { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<AntecedentesPatologicos>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Antecede__3214EC07180D9B62");

            entity.Property(e => e.Antecedente)
                .HasMaxLength(150)
                .IsUnicode(false);
            entity.Property(e => e.FechaRegistro)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime");

            entity.HasOne(d => d.Paciente).WithMany(p => p.AntecedentesPatologicos)
                .HasForeignKey(d => d.PacienteId)
                .HasConstraintName("FK_AntecedentesPatologicos_Paciente");
        });

        modelBuilder.Entity<Consulta>(entity =>
        {
            entity.HasKey(e => e.IdConsulta).HasName("PK__Consulta__9B2AD1D8AC6FA062");

            entity.Property(e => e.Diagnostico).HasMaxLength(500);
            entity.Property(e => e.FechaConsulta).HasColumnType("datetime");
            entity.Property(e => e.Tratamiento).HasMaxLength(500);

            entity.HasOne(d => d.Paciente).WithMany(p => p.Consulta)
                .HasForeignKey(d => d.PacienteId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Consulta_Paciente");
        });

        modelBuilder.Entity<LoginUser>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__LoginUse__3214EC0782699AA7");

            entity.ToTable("LoginUser");

            entity.Property(e => e.Activo).HasDefaultValue(true);
            entity.Property(e => e.PasswordKey).IsUnicode(false);
            entity.Property(e => e.Roles)
                .HasMaxLength(15)
                .IsUnicode(false);
            entity.Property(e => e.UserName)
                .HasMaxLength(20)
                .IsUnicode(false);
        });

        modelBuilder.Entity<Paciente>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Paciente__3214EC0749AFABAC");

            entity.HasIndex(e => e.Cedula, "UQ__Paciente__B4ADFE388CAD7158").IsUnique();

            entity.Property(e => e.Activo).HasDefaultValue(true);
            entity.Property(e => e.AntecedentesFamiliares).HasColumnType("text");
            entity.Property(e => e.Apellido)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.Cedula)
                .HasMaxLength(20)
                .IsUnicode(false);
            entity.Property(e => e.Direccion)
                .HasMaxLength(255)
                .IsUnicode(false);
            entity.Property(e => e.Edad).HasComputedColumnSql("(datediff(year,[FechaNacimiento],getdate())-case when dateadd(year,datediff(year,[FechaNacimiento],getdate()),[FechaNacimiento])>getdate() then (1) else (0) end)", false);
            entity.Property(e => e.FechaRegistro)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime");
            entity.Property(e => e.Genero)
                .HasMaxLength(20)
                .IsUnicode(false);
            entity.Property(e => e.Nacionalidad)
                .HasMaxLength(50)
                .IsUnicode(false);
            entity.Property(e => e.Nombre)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.Ocupacion)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.OperacionesPrevias).HasColumnType("text");
            entity.Property(e => e.Telefono)
                .HasMaxLength(20)
                .IsUnicode(false);

            entity.HasOne(d => d.UsuarioRegistroNavigation).WithMany(p => p.Pacientes)
                .HasForeignKey(d => d.UsuarioRegistro)
                .HasConstraintName("FK_Pacientes_UsuarioRegistro");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
