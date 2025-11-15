import * as React from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { auth, db } from "../firebaseConfig";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  sendPasswordResetEmail,
} from "firebase/auth";
import {
  doc,
  setDoc,
  getDoc,
  collection,
  onSnapshot,
  addDoc,
  deleteDoc,
  updateDoc,
  query,
  getDocs,
  writeBatch,
  runTransaction,
} from "firebase/firestore";

import productosIniciales from "../datos/productos";
import notificacionesIniciales from "../datos/notificaciones";

const AppContext = React.createContext();

const CLAVE_MODO_OSCURO = "@joyeria/modoOscuro";

export function AppProvider({ children }) {
  const [usuario, setUsuario] = React.useState(null);
  const [cargandoAuth, setCargandoAuth] = React.useState(true);

  const [modoOscuro, setModoOscuro] = React.useState(false);
  const esRenderInicialModoOscuro = React.useRef(true);

  const [notificaciones, setNotificaciones] = React.useState(
    notificacionesIniciales
  );

  const [productos, setProductos] = React.useState([]);
  const [carritoFirestore, setCarritoFirestore] = React.useState([]);
  const [favoritos, setFavoritos] = React.useState([]);
  const [historialPedidos, setHistorialPedidos] = React.useState([]);

  const [cargandoProductos, setCargandoProductos] = React.useState(true);
  const [cargandoDatosUsuario, setCargandoDatosUsuario] = React.useState(true);

  const [ordenamiento, setOrdenamiento] = React.useState("defecto");
  const [cupon, setCupon] = React.useState(null);
  const [mostrarModalCarrito, setMostrarModalCarrito] = React.useState(false);
  const [pasoCheckout, setPasoCheckout] = React.useState("carrito");
  const [indiceRuta, setIndiceRuta] = React.useState(0);
  const [productoDetalle, setProductoDetalle] = React.useState(null);
  const [mostrarAgregarPantalla, setMostrarAgregarPantalla] =
    React.useState(false);
  const [terminoBusqueda, setTerminoBusqueda] = React.useState("");
  const [categoriaSeleccionada, setCategoriaSeleccionada] =
    React.useState("Todos");
  const [mensajeSnack, setMensajeSnack] = React.useState("");
  const [tonoSnack, setTonoSnack] = React.useState(null);
  const [mostrarSnack, setMostrarSnack] = React.useState(false);
  const cerrarOverlays = () => {
    setMostrarModalCarrito(false);
    setPasoCheckout("carrito");
    setMostrarAgregarPantalla(false);
    setProductoDetalle(null);
  };

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      try {
        if (user) {
          const userDocRef = doc(db, "usuarios", user.uid);
          const userDoc = await getDoc(userDocRef);
          const userData = userDoc.exists()
            ? userDoc.data()
            : { rol: "cliente" };
          setUsuario({ uid: user.uid, email: user.email, ...userData });
        } else {
          setUsuario(null);
        }
      } catch (error) {
        console.error("Error grave en onAuthStateChanged: ", error);
        setUsuario(null);
      } finally {
        setCargandoAuth(false);
      }
    });
    return () => unsubscribe();
  }, []);

  React.useEffect(() => {
    setCargandoProductos(true);
    const q = query(collection(db, "productos"));
    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const productosCargados = [];
        querySnapshot.forEach((d) => {
          productosCargados.push({ id: d.id, ...d.data() });
        });
        setProductos(productosCargados);
        setCargandoProductos(false);
      },
      (error) => {
        console.error("Error cargando productos: ", error);
        mostrarMensaje("Error al cargar productos", "error");
        setCargandoProductos(false);
      }
    );
    return () => unsubscribe();
  }, []);

  React.useEffect(() => {
    if (!usuario) {
      setCarritoFirestore([]);
      setFavoritos([]);
      setHistorialPedidos([]);
      setCargandoDatosUsuario(false);
      return;
    }
    setCargandoDatosUsuario(true);

    const coleccionCarritoRef = collection(
      db,
      "usuarios",
      usuario.uid,
      "carrito"
    );
    const coleccionFavoritosRef = collection(
      db,
      "usuarios",
      usuario.uid,
      "favoritos"
    );
    const coleccionPedidosRef = collection(
      db,
      "usuarios",
      usuario.uid,
      "pedidos"
    );

    const unsubCarrito = onSnapshot(coleccionCarritoRef, (snapshot) => {
      const datosCarrito = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setCarritoFirestore(datosCarrito);
    });
    const unsubFavoritos = onSnapshot(coleccionFavoritosRef, (snapshot) => {
      const datosFavoritos = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setFavoritos(datosFavoritos);
    });
    const unsubPedidos = onSnapshot(coleccionPedidosRef, (snapshot) => {
      const datosPedidos = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      datosPedidos.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
      setHistorialPedidos(datosPedidos);
      setCargandoDatosUsuario(false);
    });

    return () => {
      unsubCarrito();
      unsubFavoritos();
      unsubPedidos();
    };
  }, [usuario]);

  React.useEffect(() => {
    const cargarModoOscuro = async () => {
      try {
        const valorGuardado = await AsyncStorage.getItem(CLAVE_MODO_OSCURO);
        if (valorGuardado !== null) {
          setModoOscuro(valorGuardado === "true");
        }
      } catch (error) {
        console.error(
          "Error al cargar modo oscuro desde AsyncStorage:",
          error
        );
      }
    };
    cargarModoOscuro();
  }, []);

  React.useEffect(() => {
    if (esRenderInicialModoOscuro.current) {
      esRenderInicialModoOscuro.current = false;
      return;
    }
    const guardarModoOscuro = async () => {
      try {
        await AsyncStorage.setItem(CLAVE_MODO_OSCURO, String(modoOscuro));
      } catch (error) {
        console.error("Error al guardar modo oscuro en AsyncStorage:", error);
      }
    };
    guardarModoOscuro();
  }, [modoOscuro]);

  const mostrarMensaje = (mensaje, tono = "success") => {
    setMensajeSnack(mensaje);
    setTonoSnack(tono);
    setMostrarSnack(true);
  };

  const cargando = cargandoAuth || cargandoProductos;

  const carrito = React.useMemo(() => {
    return carritoFirestore
      .map((itemFirestore) => {
        const productoCompleto = productos.find(
          (p) => p.id === itemFirestore.id
        );
        if (productoCompleto) {
          return {
            ...productoCompleto,
            cantidad: itemFirestore.cantidad,
          };
        }
        return null;
      })
      .filter(Boolean);
  }, [carritoFirestore, productos]);

  const totalCarrito = React.useMemo(
    () => carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0),
    [carrito]
  );

  const descuentoTotal = React.useMemo(() => {
    if (!cupon) return 0;
    return totalCarrito * cupon.descuento;
  }, [cupon, totalCarrito]);

  const totalFinal = React.useMemo(
    () => totalCarrito - descuentoTotal,
    [totalCarrito, descuentoTotal]
  );

  const contadorCarrito = React.useMemo(
    () => carrito.reduce((acc, p) => acc + p.cantidad, 0),
    [carrito]
  );

  const productosFiltrados = React.useMemo(() => {
    let productosTemp = productos.filter((p) => {
      const coincideTexto =
        !terminoBusqueda.trim() ||
        p.nombre.toLowerCase().includes(terminoBusqueda.trim().toLowerCase()) ||
        p.descripcion
          .toLowerCase()
          .includes(terminoBusqueda.trim().toLowerCase());
      const coincideCategoria =
        categoriaSeleccionada === "Todos" ||
        p.categoria === categoriaSeleccionada;
      return coincideTexto && coincideCategoria;
    });

    switch (ordenamiento) {
      case "precio_asc":
        productosTemp.sort((a, b) => a.precio - b.precio);
        break;
      case "precio_desc":
        productosTemp.sort((a, b) => b.precio - a.precio);
        break;
      case "calificacion_desc":
        productosTemp.sort((a, b) => b.calificacion - a.calificacion);
        break;
      default:
        break;
    }
    return productosTemp;
  }, [productos, terminoBusqueda, categoriaSeleccionada, ordenamiento]);

  const notificacionesNoLeidas = React.useMemo(
    () => notificaciones.filter((n) => !n.leida).length,
    [notificaciones]
  );

  const marcarNotificacionesComoLeidas = () => {
    setNotificaciones((prev) => prev.map((n) => ({ ...n, leida: true })));
  };

  const login = async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return true;
    } catch (error) {
      mostrarMensaje("Correo o contraseña incorrectos", "error");
      return false;
    }
  };

  const registro = async (email, password) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      await setDoc(doc(db, "usuarios", userCredential.user.uid), {
        email: email,
        rol: "cliente",
        fechaCreacion: new Date().toISOString(),
      });
      return true;
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        mostrarMensaje(
          "Este correo electrónico ya está registrado.",
          "error"
        );
      } else if (error.code === "auth/weak-password") {
        mostrarMensaje(
          "La contraseña debe tener al menos 6 caracteres.",
          "error"
        );
      } else {
        mostrarMensaje("No se pudo crear la cuenta.", "error");
      }
      return false;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setIndiceRuta(0);
    } catch (error) {
      console.error("Error en logout:", error);
    }
  };

  const enviarEmailRecuperacion = async (email) => {
    try {
      await sendPasswordResetEmail(auth, email);
      mostrarMensaje(
        "Correo de recuperación enviado. Revisa tu bandeja de entrada.",
        "success"
      );
      return true;
    } catch (error) {
      if (error.code === "auth/user-not-found") {
        mostrarMensaje(
          "No se encontró ningún usuario con ese correo.",
          "error"
        );
      } else {
        mostrarMensaje("Ocurrió un error. Intenta de nuevo.", "error");
        console.error("Error al enviar email de recuperación:", error);
      }
      return false;
    }
  };

  const agregarAlCarrito = async (producto) => {
    if (!usuario) {
      mostrarMensaje(
        "Debes iniciar sesión para agregar al carrito",
        "error"
      );
      return;
    }
    const docRef = doc(
      db,
      "usuarios",
      usuario.uid,
      "carrito",
      producto.id
    );
    try {
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const cantidadActual = docSnap.data().cantidad || 0;
        await updateDoc(docRef, { cantidad: cantidadActual + 1 });
      } else {
        await setDoc(docRef, { cantidad: 1 });
      }
      mostrarMensaje(`${producto.nombre} agregado al carrito`);
    } catch (error) {
      console.error("Error agregando al carrito: ", error);
      mostrarMensaje("No se pudo agregar el producto", "error");
    }
  };

  const modificarCantidadCarrito = async (productoId, cantidadRelativa) => {
    if (!usuario) return;
    const docRef = doc(
      db,
      "usuarios",
      usuario.uid,
      "carrito",
      productoId
    );
    try {
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const cantidadActual = docSnap.data().cantidad || 0;
        const nuevaCantidad = Math.max(1, cantidadActual + cantidadRelativa);
        await updateDoc(docRef, { cantidad: nuevaCantidad });
      }
    } catch (error) {
      console.error("Error modificando cantidad: ", error);
    }
  };

  const eliminarDelCarrito = async (productoId) => {
    if (!usuario) return;
    const docRef = doc(
      db,
      "usuarios",
      usuario.uid,
      "carrito",
      productoId
    );
    try {
      await deleteDoc(docRef);
    } catch (error) {
      console.error("Error eliminando del carrito: ", error);
    }
  };

  const esFavorito = (productoId) => {
    return favoritos.some((fav) => fav.id === productoId);
  };

  const toggleFavorito = async (productoId) => {
    if (!usuario) {
      mostrarMensaje(
        "Debes iniciar sesión para guardar favoritos",
        "error"
      );
      return;
    }
    const docRef = doc(
      db,
      "usuarios",
      usuario.uid,
      "favoritos",
      productoId
    );
    try {
      if (esFavorito(productoId)) {
        await deleteDoc(docRef);
        mostrarMensaje("Eliminado de favoritos", "error");
      } else {
        await setDoc(docRef, { agregadoEn: new Date().toISOString() });
        mostrarMensaje("Agregado a favoritos");
      }
    } catch (error) {
      console.error("Error en toggleFavorito: ", error);
      mostrarMensaje("No se pudo actualizar favoritos", "error");
    }
  };

  const agregarProducto = async (nuevo) => {
    try {
      const productoConCalificacion = {
        ...nuevo,
        calificacion: 0,
        numResenas: 0,
      };
      await addDoc(collection(db, "productos"), productoConCalificacion);
      mostrarMensaje(`Producto agregado: ${nuevo.nombre}`);
    } catch (error) {
      console.error("Error agregando producto: ", error);
      mostrarMensaje("Error al guardar el producto", "error");
    }
  };

  const finalizarCompra = async (datosDireccion) => {
    if (!usuario) return;

    const nuevoPedido = {
      usuarioId: usuario.uid,
      emailUsuario: usuario.email,
      fecha: new Date().toISOString(),
      items: carrito,
      total: totalFinal,
      direccion: datosDireccion,
      cuponAplicado: cupon,
      estado: "Pendiente",
    };

    try {
      await addDoc(
        collection(db, "usuarios", usuario.uid, "pedidos"),
        nuevoPedido
      );

      const batch = writeBatch(db);
      const carritoRef = collection(
        db,
        "usuarios",
        usuario.uid,
        "carrito"
      );
      const carritoSnapshot = await getDocs(carritoRef);
      carritoSnapshot.forEach((d) => {
        batch.delete(d.ref);
      });
      await batch.commit();

      setCupon(null);
      setPasoCheckout("confirmacion");
    } catch (error) {
      console.error("Error finalizando compra: ", error);
      mostrarMensaje("Error al procesar el pedido", "error");
    }
  };

  const subirCatalogoInicial = async () => {
    if (usuario?.rol !== "admin") {
      mostrarMensaje("Acción solo para administradores", "error");
      return;
    }
    const batch = writeBatch(db);
    let contador = 0;

    productosIniciales.forEach((producto) => {
      const docRef = doc(db, "productos", producto.id);
      const { id, ...datosProducto } = producto;
      batch.set(docRef, datosProducto);
      contador++;
    });
    
    try {
      await batch.commit();
      mostrarMensaje(
        `¡Éxito! ${contador} productos subidos a Firestore.`,
        "success"
      );
    } catch (error) {
      console.error("Error en la subida masiva: ", error);
      mostrarMensaje("Error al subir el catálogo", "error");
    }
  };

  const agregarResena = async (productoId, resenaData) => {
    if (!usuario) {
      mostrarMensaje(
        "Debes iniciar sesión para dejar una reseña",
        "error"
      );
      return false;
    }

    const productoRef = doc(db, "productos", productoId);
    const resenaRef = doc(
      collection(db, "productos", productoId, "resenas")
    );

    try {
      await runTransaction(db, async (transaccion) => {
        const productoDoc = await transaccion.get(productoRef);
        if (!productoDoc.exists()) {
          throw new Error("El producto no existe.");
        }
        const datosProducto = productoDoc.data();
        const calificacionActual = datosProducto.calificacion || 0;
        const numResenasActual = datosProducto.numResenas || 0;

        const nuevoTotalCalificaciones =
          calificacionActual * numResenasActual + resenaData.calificacion;
        const nuevoNumResenas = numResenasActual + 1;
        const nuevaCalificacionPromedio =
          Math.round(
            (nuevoTotalCalificaciones / nuevoNumResenas) * 10
          ) / 10;

        transaccion.update(productoRef, {
          calificacion: nuevaCalificacionPromedio,
          numResenas: nuevoNumResenas,
        });

        transaccion.set(resenaRef, {
          ...resenaData,
          fecha: new Date().toISOString(),
        });
      });

      mostrarMensaje("¡Gracias por tu reseña!", "success");
      return true;
    } catch (error) {
      console.error("Error al agregar reseña: ", error);
      mostrarMensaje(
        "No se pudo enviar tu reseña. Intenta de nuevo.",
        "error"
      );
      return false;
    }
  };

  const actualizarEstadoPedido = async (
    usuarioIdDelPedido,
    pedidoId,
    nuevoEstado
  ) => {
    if (usuario?.rol !== "admin") {
      mostrarMensaje("Acción solo para administradores", "error");
      return false;
    }

    const pedidoRef = doc(
      db,
      "usuarios",
      usuarioIdDelPedido,
      "pedidos",
      pedidoId
    );

    try {
      await updateDoc(pedidoRef, {
        estado: nuevoEstado,
      });
      mostrarMensaje(
        `Pedido #${pedidoId.slice(-6)} actualizado a "${nuevoEstado}"`,
        "success"
      );
      return true;
    } catch (error) {
      console.error("Error actualizando estado del pedido: ", error);
      mostrarMensaje("No se pudo actualizar el pedido", "error");
      return false;
    }
  };

  const resetearFlujoCompra = () => {
    setMostrarModalCarrito(false);
    setTimeout(() => {
      setPasoCheckout("carrito");
    }, 300);
  };

  const aplicarCupon = (codigo) => {
    const cuponesValidos = { JOYAS10: 0.1, PROMO20: 0.2 };
    const codigoMayus = codigo.toUpperCase();
    if (cuponesValidos[codigoMayus]) {
      setCupon({
        codigo: codigoMayus,
        descuento: cuponesValidos[codigoMayus],
      });
      mostrarMensaje(`Cupón '${codigoMayus}' aplicado!`);
    } else {
      mostrarMensaje("El cupón ingresado no es válido", "error");
    }
  };

  const quitarCupon = () => {
    setCupon(null);
    mostrarMensaje("Cupón quitado", "error");
  };

  const valor = {
    usuario,
    cargandoAuth,
    login,
    registro,
    logout,
    enviarEmailRecuperacion,
    productos,
    carrito,
    favoritos,
    historialPedidos,
    cargando,
    cargandoProductos,
    cargandoDatosUsuario,
    modoOscuro,
    setModoOscuro,
    indiceRuta,
    setIndiceRuta,
    productoDetalle,
    setProductoDetalle,
    mostrarAgregarPantalla,
    setMostrarAgregarPantalla,
    mostrarModalCarrito,
    setMostrarModalCarrito,
    pasoCheckout,
    setPasoCheckout,
    mensajeSnack,
    setMensajeSnack,
    tonoSnack,
    setTonoSnack,
    mostrarSnack,
    setMostrarSnack,
    mostrarMensaje,
    notificaciones,
    setNotificaciones,
    notificacionesNoLeidas,
    marcarNotificacionesComoLeidas,
    terminoBusqueda,
    setTerminoBusqueda,
    categoriaSeleccionada,
    setCategoriaSeleccionada,
    ordenamiento,
    setOrdenamiento,
    productosFiltrados,
    agregarAlCarrito,
    eliminarDelCarrito,
    modificarCantidadCarrito,
    toggleFavorito,
    esFavorito,
    cupon,
    setCupon,
    totalCarrito,
    descuentoTotal,
    totalFinal,
    contadorCarrito,
    finalizarCompra,
    resetearFlujoCompra,
    aplicarCupon,
    quitarCupon,
    agregarProducto,
    subirCatalogoInicial,
    agregarResena,
    actualizarEstadoPedido,
    cerrarOverlays,
  };

  return <AppContext.Provider value={valor}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const contexto = React.useContext(AppContext);
  if (contexto === undefined) {
    throw new Error("useAppContext debe ser usado dentro de un AppProvider");
  }
  return contexto;
}
