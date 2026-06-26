<script setup lang="ts">
import { useProductoStore } from './stores/productoStore'

const store = useProductoStore()
</script>

<template>
  <main>
    <h1>Store de productos</h1>
    <ul>
      <li v-for="producto in store.productos" :key="producto.id">
        {{ producto.nombre }} - ${{ producto.precio }} - Stock: {{ producto.stock }}
      </li>
    </ul>

    <p>Total inventario: ${{ store.totalInventario }}</p>

    <button
      @click="store.agregarProducto({ id: 3, nombre: 'Teclado', precio: 120, stock: 8 })"
    >
      Agregar producto
    </button>
  </main>
</template>

<style scoped>
main {
  font-family: Arial, sans-serif;
  padding: 2rem;
}

button {
  margin-top: 1rem;
  padding: 0.5rem 1rem;
}
</style>
