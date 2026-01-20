import axios from "axios";

const API = "https://www.back.quadra.ofsystem.com.pe/api/v1";

const authHeader = () => {
  const token = localStorage.getItem("token");

  if (!token || token === "undefined") {
    throw new Error("Token inválido");
  }

  return {
    Authorization: `Bearer ${token}`,
    Accept: "application/json"
  };
};

export const listarEmpresas = () => {
  return axios.get(`${API}/empresas`, {
    headers: authHeader()
  });
};

export const buscarEmpresas = (termino) => {
  const params = {};

  if (/^\d{11}$/.test(termino)) {
    // RUC
    params.ruc = termino;
  } else {
    // Texto libre
    params.razon_social = termino;
    // si tu backend lo soporta:
    // params.actividad = termino;
  }

  return axios.get(`${API}/empresas`, {
    headers: authHeader(),
    params
  });
};


export const crearEmpresa = (empresa) => {
  const formData = new FormData();

  Object.entries(empresa).forEach(([key, value]) => {
    if (value !== null && value !== "") {
      formData.append(key, value);
    }
  });

  return axios.post(`${API}/empresas`, formData, {
    headers: authHeader()
  });
};

export const actualizarEmpresa = (id, empresa) => {
  const formData = new FormData();

  Object.entries(empresa).forEach(([key, value]) => {
    if (value !== null && value !== "") {
      formData.append(key, value);
    }
  });

  return axios.post(
    `${API}/empresas/${id}?_method=PUT`,
    formData,
    { headers: authHeader() }
  );
};
