'use client'

import { useSyncExternalStore } from 'react'

/**
 * Panier du visiteur, gardé dans le navigateur (localStorage).
 * Il ne contient que des identifiants et des quantités : prix et stock sont
 * toujours relus en base au moment de la commande.
 */
export interface LignePanier {
  id: string
  quantite: number
}

const CLE = 'ssaea-panier'
const EVENEMENT = 'ssaea-panier-change'
const QUANTITE_MAX = 20
const VIDE: LignePanier[] = []

function analyser(brut: string | null): LignePanier[] {
  if (!brut) return VIDE
  try {
    const valeur: unknown = JSON.parse(brut)
    if (!Array.isArray(valeur)) return VIDE
    return valeur
      .filter((l): l is LignePanier =>
        !!l && typeof l.id === 'string' && /^\d+$/.test(l.id) && Number.isInteger(l.quantite) && l.quantite > 0)
      .map(l => ({ id: l.id, quantite: Math.min(l.quantite, QUANTITE_MAX) }))
  } catch {
    return VIDE
  }
}

// useSyncExternalStore veut la même référence tant que rien n'a changé
let dernierBrut: string | null = null
let dernieresLignes: LignePanier[] = VIDE

function lire(): LignePanier[] {
  let brut: string | null = null
  try {
    brut = localStorage.getItem(CLE)
  } catch {
    return VIDE
  }
  if (brut !== dernierBrut) {
    dernierBrut = brut
    dernieresLignes = analyser(brut)
  }
  return dernieresLignes
}

function ecrire(lignes: LignePanier[]) {
  try {
    if (lignes.length) localStorage.setItem(CLE, JSON.stringify(lignes))
    else localStorage.removeItem(CLE)
  } catch {
    /* navigation privée stricte : le panier reste vide */
  }
  window.dispatchEvent(new Event(EVENEMENT))
}

function abonner(rappel: () => void) {
  window.addEventListener('storage', rappel) // autres onglets
  window.addEventListener(EVENEMENT, rappel)
  return () => {
    window.removeEventListener('storage', rappel)
    window.removeEventListener(EVENEMENT, rappel)
  }
}

/** Lignes du panier, à jour dans tous les composants et tous les onglets. */
export function usePanier(): LignePanier[] {
  return useSyncExternalStore(abonner, lire, () => VIDE)
}

export function nombreArticles(lignes: LignePanier[]): number {
  return lignes.reduce((total, l) => total + l.quantite, 0)
}

/** Ajoute un article ; `stock` borne la quantité quand on le connaît. */
export function ajouterAuPanier(id: string, stock?: number) {
  const lignes = lire()
  const max = Math.min(QUANTITE_MAX, stock && stock > 0 ? stock : QUANTITE_MAX)
  const existante = lignes.find(l => l.id === id)
  if (existante) {
    ecrire(lignes.map(l => (l.id === id ? { ...l, quantite: Math.min(l.quantite + 1, max) } : l)))
  } else {
    ecrire([...lignes, { id, quantite: 1 }])
  }
}

export function changerQuantite(id: string, quantite: number) {
  const q = Math.max(0, Math.min(Math.floor(quantite), QUANTITE_MAX))
  ecrire(q === 0 ? lire().filter(l => l.id !== id) : lire().map(l => (l.id === id ? { ...l, quantite: q } : l)))
}

export function retirerDuPanier(id: string) {
  ecrire(lire().filter(l => l.id !== id))
}

export function viderPanier() {
  ecrire([])
}
