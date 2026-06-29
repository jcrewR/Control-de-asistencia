import { useState, useEffect } from "react";

export function useAuth() {
  const [usuarioActual, setUsuarioActual] = useState(null);

  // Cargar usuario actual desde localStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("usuarioActual"));
    if (data) setUsuarioActual(data);
  }, []);

  // Guardar usuario actual en localStorage
  function guardarSesion(usuario) {
    localStorage.setItem("usuarioActual", JSON.stringify(usuario));
    setUsuarioActual(usuario);
  }

  // LOGIN
  function login(usuario, password) {
    const colaboradores = JSON.parse(localStorage.getItem("colaboradores")) || [];

    const encontrado = colaboradores.find(
      c => c.usuario === usuario && c.password === password
    );

    if (!encontrado) {
      return { ok: false, mensaje: "Usuario o contraseña incorrectos" };
    }

    // Cargar perfil
    const perfiles = JSON.parse(localStorage.getItem("perfiles")) || [];
    const perfil = perfiles.find(p => p.id === encontrado.id);

    const sesion = {
      ...encontrado,
      perfil
    };

    guardarSesion(sesion);

    return {
      ok: true,
      debeCambiarPassword: encontrado.debeCambiarPassword
    };
  }

  // LOGOUT
  function logout() {
    localStorage.removeItem("usuarioActual");
    setUsuarioActual(null);
  }

  // CAMBIAR CONTRASEÑA
  function cambiarPassword(nueva) {
    if (!usuarioActual) return;

    const colaboradores = JSON.parse(localStorage.getItem("colaboradores")) || [];

    const actualizados = colaboradores.map(c =>
      c.id === usuarioActual.id
        ? { ...c, password: nueva, debeCambiarPassword: false }
        : c
    );

    localStorage.setItem("colaboradores", JSON.stringify(actualizados));

    // Actualizar sesión
    const actualizado = {
      ...usuarioActual,
      password: nueva,
      debeCambiarPassword: false
    };

    guardarSesion(actualizado);
  }

  // VERIFICAR PERMISOS
  function tienePermiso(permiso) {
    if (!usuarioActual) return false;
    return usuarioActual.perfil?.permisos?.includes(permiso);
  }

  return {
    usuarioActual,
    login,
    logout,
    cambiarPassword,
    tienePermiso
  };
}
