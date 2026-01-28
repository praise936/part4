import React from 'react'
import './ProductDisplay.css'

function ProductItem({ product, onSelect, isSelected }) {
  return (
    <div 
      className={`product-item ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(product)}
    >
      <div className="product-header">
        <div className="product-color" style={{ backgroundColor: product.color }}></div>
        <h4>{product.name}</h4>
        <span className="product-source">{product.source_process}</span>
      </div>
      <div className="product-details">
        <div className="product-stat">
          <span>Boiling: {product.boiling_point}°C</span>
        </div>
        <div className="product-stat">
          <span>Density: {product.density} kg/m³</span>
        </div>
      </div>
      <p className="product-description">{product.description.substring(0, 100)}...</p>
    </div>
  )
}

function ProductDisplay({ products, onProductSelect, selectedProduct }) {
  if (selectedProduct) {
    return (
      <div className="product-detail-view">
        <div className="product-detail-header" style={{ backgroundColor: selectedProduct.color + '30' }}>
          <div className="product-detail-color" style={{ backgroundColor: selectedProduct.color }}></div>
          <div>
            <h2>{selectedProduct.name}</h2>
            <p className="product-detail-source">From: {selectedProduct.source_process}</p>
          </div>
        </div>
        <div className="product-detail-body">
          <div className="product-detail-stats">
            <div className="product-detail-stat">
              <span className="stat-label">Boiling Point</span>
              <span className="stat-value">{selectedProduct.boiling_point}°C</span>
            </div>
            <div className="product-detail-stat">
              <span className="stat-label">Density</span>
              <span className="stat-value">{selectedProduct.density} kg/m³</span>
            </div>
            <div className="product-detail-stat">
              <span className="stat-label">Carbon Atoms</span>
              <span className="stat-value">{selectedProduct.carbon_atoms}</span>
            </div>
          </div>
          <div className="product-detail-description">
            <h4>Description</h4>
            <p>{selectedProduct.description}</p>
          </div>
          <div className="product-detail-uses">
            <h4>Uses</h4>
            <p>{selectedProduct.uses}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="product-display">
      <div className="product-display-header">
        <h3>Refinery Products</h3>
        <span className="product-count">{products.length} products</span>
      </div>
      <div className="product-list">
        {products.map((product, index) => (
          <ProductItem
            key={index}
            product={product}
            onSelect={onProductSelect}
            isSelected={selectedProduct?.id === product.id}
          />
        ))}
      </div>
    </div>
  )
}

export default ProductDisplay
