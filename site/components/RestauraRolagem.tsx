'use client'

import { useEffect } from 'react'

// Ao clicar num link para outra página, marca na página atual o id da seção onde o clique
// aconteceu (#id). Assim, ao voltar, o navegador vai direto para a seção, de forma nativa e
// instantânea, sem cálculo de rolagem por JavaScript.
export default function RestauraRolagem() {
  useEffect(() => {
    const aoClicar = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element).closest('a[href]') as HTMLAnchorElement | null
      if (!a || a.target === '_blank' || a.origin !== location.origin || a.pathname === location.pathname) return
      const secao = a.closest('section[id]')
      if (secao) history.replaceState(history.state, '', '#' + secao.id)
    }
    document.addEventListener('click', aoClicar, true)
    return () => document.removeEventListener('click', aoClicar, true)
  }, [])
  return null
}
