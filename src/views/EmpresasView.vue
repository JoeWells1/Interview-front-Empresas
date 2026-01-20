<template>
  <div class="page">
    <div class="card">
      <h2>Registro de Empresas</h2>

      <!-- FORMULARIO -->
      <form @submit.prevent="guardar">
        <h3>Datos Generales</h3>
        <div class="grid">
          <div>
            <label>RUC</label>
            <input v-model="empresa.ruc" maxlength="11" />
            <small class="error" v-if="errores.ruc">{{ errores.ruc }}</small>
          </div>

          <div>
            <label>Razón Social</label>
            <input v-model="empresa.razon_social" />
            <small class="error" v-if="errores.razon_social">{{ errores.razon_social }}</small>
          </div>

          <div>
            <label>Nombre Comercial</label>
            <input v-model="empresa.nombre_comercial" />
          </div>
        </div>

        <h3>Ubicación</h3>
        <div class="grid">
          <div>
            <label>Dirección</label>
            <input v-model="empresa.direccion" />
          </div>

          <div>
            <label>Ubigeo</label>
            <input v-model="empresa.ubigeo" maxlength="6" />
            <small class="error" v-if="errores.ubigeo">{{ errores.ubigeo }}</small>
          </div>

          <div>
            <label>Distrito</label>
            <input v-model="empresa.distrito" />
          </div>

          <div>
            <label>Provincia</label>
            <input v-model="empresa.provincia" />
          </div>

          <div>
            <label>Departamento</label>
            <input v-model="empresa.departamento" />
          </div>
        </div>

        <h3>Contacto</h3>
        <div class="grid">
          <div>
            <label>Teléfono</label>
            <input v-model="empresa.telefono" />
          </div>

          <div>
            <label>Email</label>
            <input type="email" v-model="empresa.email" />
          </div>

          <div>
            <label>Web</label>
            <input v-model="empresa.web" />
            <small class="error" v-if="errores.web">{{ errores.web }}</small>
          </div>
        </div>

        <h3>Credenciales SUNAT</h3>
        <div class="grid">
          <div>
            <label>Usuario SOL</label>
            <input v-model="empresa.usuario_sol" />
          </div>

          <div>
            <label>Clave SOL</label>
            <input type="password" v-model="empresa.clave_sol" />
          </div>
        </div>

        <div class="actions">
          <button class="btn-create" :disabled="!formularioValido">
            {{ editando ? "Actualizar Empresa" : "Guardar Empresa" }}
          </button>
          <button
            v-if="editando"
            type="button"
            class="btn-edit"
            @click="cancelarEdicion"
          >
            Cancelar
          </button>
        </div>
      </form>

      <hr />

      <!-- BUSQUEDA -->
      <div style="margin:20px 0; display:flex; gap:10px">
        <input
          v-model="busqueda"
          placeholder="Buscar por RUC o Razón Social"
          style="flex:1"
        />
        <button class="btn-edit" @click="buscar">Buscar</button>
        <button class="btn-edit" @click="limpiarBusqueda">Limpiar</button>
      </div>

      <!-- TABLA -->
      <table v-if="empresas.length">
        <thead>
          <tr>
            <th>RUC</th>
            <th>Razón Social</th>
            <th>Distrito</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="e in empresas" :key="e.id">
            <td>{{ e.ruc }}</td>
            <td>{{ e.razon_social }}</td>
            <td>{{ e.distrito }}</td>
            <td>
              <button class="btn-edit" @click="editarEmpresa(e)">Editar</button>
            </td>
          </tr>
        </tbody>
      </table>

      <p v-else>No hay empresas registradas.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import {
  crearEmpresa,
  listarEmpresas,
  actualizarEmpresa,
  buscarEmpresas
} from "../services/empresaService";

const router = useRouter();

const empresas = ref([]);
const busqueda = ref("");
const errores = ref({});
const editando = ref(false);
const empresaId = ref(null);

const empresa = ref({
  ruc: "",
  razon_social: "",
  nombre_comercial: "",
  direccion: "",
  ubigeo: "",
  distrito: "",
  provincia: "",
  departamento: "",
  telefono: "",
  email: "",
  web: "",
  usuario_sol: "",
  clave_sol: ""
});

const formularioValido = computed(() => {
  errores.value = {};

  if (empresa.value.ruc.length !== 11) errores.value.ruc = "RUC inválido";
  if (!empresa.value.razon_social) errores.value.razon_social = "Campo obligatorio";
  if (empresa.value.ubigeo && empresa.value.ubigeo.length !== 6) errores.value.ubigeo = "Ubigeo inválido";
  if (empresa.value.web && !empresa.value.web.startsWith("http")) errores.value.web = "URL inválida";

  return Object.keys(errores.value).length === 0;
});

const cargarEmpresas = async () => {
  const res = await listarEmpresas();
  empresas.value = res.data?.data?.data ?? [];
};

const guardar = async () => {
  if (!formularioValido.value) return;

  if (editando.value) {
    await actualizarEmpresa(empresaId.value, empresa.value);
  } else {
    await crearEmpresa(empresa.value);
  }

  limpiarFormulario();
  await cargarEmpresas();
};

const editarEmpresa = (e) => {
  empresaId.value = e.id;
  editando.value = true;
  Object.assign(empresa.value, e);
  empresa.value.clave_sol = "";
};

const cancelarEdicion = () => {
  limpiarFormulario();
};

const limpiarFormulario = () => {
  Object.keys(empresa.value).forEach(k => empresa.value[k] = "");
  editando.value = false;
  empresaId.value = null;
};

const buscar = async () => {
  const q = busqueda.value.trim();

  if (!q) {
    await cargarEmpresas();
    return;
  }

  try {
    const res = await buscarEmpresas(q);

    // 👇 punto exacto donde viene la data REAL
    const raw = res.data?.data?.data;

    if (Array.isArray(raw)) {
      empresas.value = raw;
    } 
    else if (raw && typeof raw === "object") {
      empresas.value = [raw];
    } 
    else {
      empresas.value = [];
    }

  } catch (err) {
    console.error("Error al buscar empresa", err);
    empresas.value = [];
  }
};

const limpiarBusqueda = async () => {
  busqueda.value = "";
  await cargarEmpresas();
};

onMounted(() => {
  if (!localStorage.getItem("token")) {
    router.push("/login");
    return;
  }
  cargarEmpresas();
});
</script>

<style scoped>
.page {
  background: linear-gradient(135deg, #ff512f, #dd2476);
  min-height: 100vh;
  padding: 40px;
}
.card {
  max-width: 1100px;
  margin: auto;
  background: white;
  border-radius: 18px;
  padding: 30px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 15px;
}
.actions {
  margin-top: 25px;
  text-align: right;
}
.btn-create {
  background: #2e7d32;
  color: white;
  padding: 12px 20px;
  border-radius: 10px;
  border: none;
  font-weight: bold;
}
.btn-edit {
  background: #1565c0;
  color: white;
  padding: 8px 14px;
  border-radius: 8px;
  border: none;
}
.error {
  color: #d32f2f;
  font-size: 12px;
}
table {
  width: 100%;
  margin-top: 20px;
  border-collapse: collapse;
}
th, td {
  padding: 10px;
  border-bottom: 1px solid #eee;
}
</style>
