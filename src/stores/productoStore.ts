import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export interface Producto {
  id: number
  nombre: string
  precio: number
  stock: number
}

export const useProductoStore = defineStore('producto', () => {
  const productos = ref<Producto[]>([
    { id: 1, nombre: 'Laptop', precio: 3500, stock: 5 },
    { id: 2, nombre: 'Mouse', precio: 80, stock: 10 }
  ])

  const totalInventario = computed(() => {
    return productos.value.reduce((total, producto) => {
      return total + producto.precio * producto.stock
    }, 0)
  })

  function agregarProducto(producto: Producto) {
    productos.value.push(producto)
  }

  return {
    productos,
    totalInventario,
    agregarProducto
  }
})
