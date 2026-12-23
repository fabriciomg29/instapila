'use client'

import { useEffect } from 'react'

// Marca o cabeçalho com a classe "rolou" assim que a página sai do topo.
export default function CabecalhoRolagem() {
  useEffect(() => {
    const cab = document.querySelector('.cabecalho')
    if (!cab) return
    const atualizar = () => cab.classList.toggle('rolou', window.scrollY > 4)
    atualizar()
    window.addEventListener('scroll', atualizar, { passive: true })
    return () => window.removeEventListener('scroll', atualizar)
  }, [])
  return null
}
