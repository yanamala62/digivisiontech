import React from 'react';
import { ProductItem, SolutionItem } from '../../types/site';
import {
  CLIENT_LOGO_IMAGES,
  DETAIL_DIAGRAMS,
  ORIGINAL_BRAND,
  getProductOrSolutionImage,
} from '../../utils/illustrationUri';

export const MatrixLogoSvg: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <img
    src={ORIGINAL_BRAND.logo}
    alt="Digivision Technologies"
    width={compact ? 117 : 138}
    height={compact ? 44 : 52}
    className="mx-brand-logo"
  />
);

export const CardIllustrationSvg: React.FC<{
  variant: string;
  label?: string;
  imageSrc?: string;
}> = ({ variant, label, imageSrc }) => {
  const src = imageSrc || getProductOrSolutionImage(variant);
  const isSvg = src.toLowerCase().endsWith('.svg');
  return (
    <div className={`mx-photo-frame ${isSvg ? 'is-svg-icon' : 'is-product-photo'}`}>
      <img
        src={src}
        alt={label || variant}
        width={260}
        height={160}
        className={`mx-card-img ${isSvg ? 'contain' : 'contain-photo'}`}
      />
    </div>
  );
};

export const ArchitectureDiagramSvg: React.FC<{
  title: string;
  nodes: SolutionItem['diagramNodes'];
  diagramKind?: 'overview' | 'process';
  imageSrc?: string;
}> = ({ title, diagramKind = 'process', imageSrc }) => {
  const src =
    imageSrc ||
    (diagramKind === 'overview'
      ? DETAIL_DIAGRAMS.accessOverview
      : DETAIL_DIAGRAMS.accessProcess);

  return (
    <div className="mx-diagram-box" data-testid="architecture-diagram">
      <div className="mx-diagram-header">
        <span className="mx-diagram-badge">
          {diagramKind === 'overview' ? 'SOLUTION OVERVIEW DIAGRAM' : 'PROCESS DIAGRAM'}
        </span>
        <h4>{title}</h4>
      </div>
      <img
        src={src}
        alt={`${title} Diagram`}
        className="mx-diagram-img"
      />
    </div>
  );
};

export const ProductInterfaceDiagramSvg: React.FC<{
  productTitle: string;
  variant: ProductItem['diagramVariant'];
  mode: 'hardware' | 'topology';
  imageSrc?: string;
  badgeLabel?: string;
}> = ({ productTitle, mode, imageSrc, badgeLabel }) => {
  const src =
    imageSrc ||
    (mode === 'hardware'
      ? DETAIL_DIAGRAMS.argoFace300Interface
      : DETAIL_DIAGRAMS.argoFace210Interface);

  const label =
    badgeLabel ||
    (mode === 'hardware' ? 'INTERFACE DIAGRAM (MODEL 300)' : 'INTERFACE DIAGRAM (MODEL 210)');

  return (
    <div className="mx-diagram-box" data-testid="product-interface-diagram">
      <div className="mx-diagram-header">
        <span className="mx-diagram-badge">{label}</span>
        <h4>{productTitle}</h4>
      </div>
      <img
        src={src}
        alt={`${productTitle} Interface Diagram`}
        className="mx-diagram-img"
      />
    </div>
  );
};

export const MakeInIndiaBadgeSvg: React.FC = () => (
  <img
    src={ORIGINAL_BRAND.makeInIndiaBadge}
    alt="Make in India"
    width={130}
    height={44}
    className="mx-mii-img"
  />
);

export const ClientLogoBadge: React.FC<{ name: string }> = ({ name }) => {
  const src = CLIENT_LOGO_IMAGES[name];
  if (src) {
    return (
      <div className="mx-logo-pill">
        <img src={src} alt={name} className="mx-client-logo-img" />
      </div>
    );
  }
  return (
    <div className="mx-logo-pill">
      <span className="mx-logo-name">{name}</span>
    </div>
  );
};
