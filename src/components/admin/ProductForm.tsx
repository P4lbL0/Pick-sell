'use client'

import React, { useState } from 'react'
import { adminApi } from '@/lib/admin-api'
import { AdminIcon } from '@/components/admin/AdminIcon'
import { LIBELLES_CATEGORIE } from '@/lib/boutique'
import type { Caracteristique, Product } from '@/lib/types'

// Lignes proposées quand une fiche n'a encore aucune caractéristique
const LIGNES_HABITUELLES = ['Diamètre', 'Épaisseur', 'Verre', 'Étanchéité', 'Mouvement', 'Bracelet']

interface ProductFormProps {
  product?: Product | null
  onClose: () => void
}

export default function ProductForm({ product, onClose }: ProductFormProps) {
  const [formData, setFormData] = useState({
    title: product?.title || '',
    price: product?.price || 0,
    short_description: product?.short_description || '',
    long_description: product?.long_description || '',
    stock: product?.stock || 0,
    category: product?.category || 'seiko-mod',
    universe: product?.universe || 'horlogerie',
    image_url: product?.image_url || '',
    vinted_url: product?.vinted_url || '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState<string>(product?.image_url || '')
  const [caracteristiques, setCaracteristiques] = useState<Caracteristique[]>(
    Array.isArray(product?.caracteristiques) ? product.caracteristiques : [],
  )

  const changerLigne = (i: number, champ: keyof Caracteristique, valeur: string) =>
    setCaracteristiques(lignes => lignes.map((l, j) => (j === i ? { ...l, [champ]: valeur } : l)))
  const deplacerLigne = (i: number, sens: -1 | 1) =>
    setCaracteristiques(lignes => {
      const j = i + sens
      if (j < 0 || j >= lignes.length) return lignes
      const copie = [...lignes]
      ;[copie[i], copie[j]] = [copie[j], copie[i]]
      return copie
    })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'stock' 
        ? (value === '' ? 0 : parseFloat(value) || 0)
        : value
    }))
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    setError('')

    try {
      const formDataToSend = new FormData()
      formDataToSend.append('file', file)

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formDataToSend,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de l\'upload')
      }

      setFormData(prev => ({
        ...prev,
        image_url: data.url,
      }))
      setPreview(data.url)
    } catch (err: unknown) {
      setError(`Erreur upload: ${err instanceof Error ? err.message : String(err)}`)
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const payload = {
        ...formData,
        // Lignes incomplètes ignorées
        caracteristiques: caracteristiques
          .map(l => ({ libelle: l.libelle.trim(), valeur: l.valeur.trim() }))
          .filter(l => l.libelle && l.valeur),
      }

      if (product?.id) {
        await adminApi('products', { method: 'PUT', body: { id: product.id, ...payload } })
      } else {
        await adminApi('products', { method: 'POST', body: payload })
      }

      onClose()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Erreur')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="admin-form">
        <h2>{product ? 'Éditer le produit' : 'Ajouter un produit'}</h2>

        {error && <div className="error-message">{error}</div>}

        <div className="form-group">
          <label htmlFor="title">Titre *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Ex. Montre automatique cadran violet"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="price">Prix (€) *</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price || 0}
              onChange={handleChange}
              required
              step="0.01"
              min="0"
            />
          </div>
          <div className="form-group">
            <label htmlFor="stock">Stock *</label>
            <input
              type="number"
              id="stock"
              name="stock"
              value={formData.stock || 0}
              onChange={handleChange}
              required
              min="0"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="universe">Univers *</label>
            <select
              id="universe"
              name="universe"
              value={formData.universe}
              onChange={handleChange}
              required
            >
              <option value="horlogerie">Horlogerie</option>
              <option value="informatique">Informatique</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="category">Catégorie *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              {(Object.keys(LIBELLES_CATEGORIE) as Product['category'][]).map(c => (
                <option key={c} value={c}>{LIBELLES_CATEGORIE[c]}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="short_description">Description courte *</label>
          <textarea
            id="short_description"
            name="short_description"
            value={formData.short_description}
            onChange={handleChange}
            required
            rows={2}
            placeholder="Brève description (visible en listing)"
          />
        </div>

        <div className="form-group">
          <label htmlFor="long_description">Description détaillée *</label>
          <textarea
            id="long_description"
            name="long_description"
            value={formData.long_description}
            onChange={handleChange}
            required
            rows={5}
            placeholder="Description complète du produit"
          />
        </div>

        <fieldset className="form-group caracteristiques">
          <legend>Caractéristiques</legend>
          <p className="form-hint">
            Affichées dans le volet « Caractéristiques » de la fiche, dans cet ordre. Une ligne sans valeur n&apos;est pas
            enregistrée.
          </p>
          {caracteristiques.map((l, i) => (
            <div key={i} className="caracteristique-ligne">
              <input
                type="text"
                aria-label={`Libellé de la ligne ${i + 1}`}
                value={l.libelle}
                onChange={e => changerLigne(i, 'libelle', e.target.value)}
                placeholder="Libellé (ex. Diamètre)"
                maxLength={60}
              />
              <input
                type="text"
                aria-label={`Valeur de la ligne ${i + 1}`}
                value={l.valeur}
                onChange={e => changerLigne(i, 'valeur', e.target.value)}
                placeholder="Valeur (ex. 40 mm)"
                maxLength={160}
              />
              <div className="caracteristique-actions">
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => deplacerLigne(i, -1)} disabled={i === 0} aria-label={`Monter la ligne ${i + 1}`}>
                  <AdminIcon name="chevronUp" />
                </button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => deplacerLigne(i, 1)} disabled={i === caracteristiques.length - 1} aria-label={`Descendre la ligne ${i + 1}`}>
                  <AdminIcon name="chevronDown" />
                </button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setCaracteristiques(ls => ls.filter((_, j) => j !== i))} aria-label={`Retirer la ligne ${i + 1}`}>
                  <AdminIcon name="trash" />
                </button>
              </div>
            </div>
          ))}
          <div className="caracteristique-ajout">
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setCaracteristiques(ls => [...ls, { libelle: '', valeur: '' }])}>
              <AdminIcon name="plus" /> Ajouter une ligne
            </button>
            {caracteristiques.length === 0 && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setCaracteristiques(LIGNES_HABITUELLES.map(libelle => ({ libelle, valeur: '' })))}
              >
                Proposer les lignes habituelles
              </button>
            )}
          </div>
        </fieldset>

        <div className="form-group">
          <label htmlFor="vinted_url">Lien Vinted</label>
          <input
            type="url"
            id="vinted_url"
            name="vinted_url"
            value={formData.vinted_url}
            onChange={handleChange}
            placeholder="https://www.vinted.fr/items/..."
          />
        </div>

        <div className="form-group">
          <label htmlFor="image_file">Photo du produit *</label>
          <div style={{ background: '#f0f4ff', border: '2px dashed #667eea', borderRadius: 10, padding: '1rem', marginBottom: '0.5rem' }}>
            <p style={{ fontSize: '0.8rem', color: '#4a5568', marginBottom: '0.75rem', fontWeight: 600 }}>
              Cette photo apparaît sur la fiche produit et dans la liste des produits.
            </p>
            <label style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              background: uploading ? '#a0aec0' : 'linear-gradient(135deg,#667eea,#764ba2)',
              color: 'white', borderRadius: 8, padding: '14px 20px',
              fontWeight: 700, fontSize: '1rem', cursor: uploading ? 'not-allowed' : 'pointer',
              minHeight: 52, width: '100%', boxSizing: 'border-box' as const,
            }}>
              {uploading ? 'Upload en cours...' : 'Choisir une photo'}
              <input type="file" id="image_file" accept="image/*"
                onChange={handleImageUpload} disabled={uploading}
                style={{ display: 'none' }} />
            </label>
            {preview && (
              <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: 12 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={preview} alt="Aperçu"
                  style={{ width: 80, height: 80, borderRadius: 8, objectFit: 'cover', border: '2px solid #667eea' }} />
                <div>
                  <p style={{ fontSize: '0.8rem', color: '#22c55e', fontWeight: 700 }}>Photo chargée</p>
                  <button type="button" onClick={() => { setPreview(''); setFormData(p => ({ ...p, image_url: '' })) }}
                    style={{ fontSize: '0.75rem', color: '#e53e3e', background: 'none', border: 'none', cursor: 'pointer', padding: 0, marginTop: 4 }}>
                    ✕ Supprimer
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Enregistrement...' : 'Enregistrer'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Annuler
          </button>
        </div>
      </form>
    </div>
  )
}
