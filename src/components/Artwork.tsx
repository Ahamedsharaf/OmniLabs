import { Fragment, type HTMLAttributes } from 'react';
import assets from '../site/assets.json';
import optimized from '../site/optimized-images.json';
import placeholders from '../site/image-placeholders.json';
import { useCmsPage } from '../cms/context';

export type ArtworkName = keyof typeof assets;
type PictureSource = { image: ArtworkName; media: string; sizes: string };
type Props = HTMLAttributes<HTMLDivElement> & {
  image: ArtworkName;
  fit?: 'cover' | 'contain';
  positionId?: string;
  eager?: boolean;
  priority?: 'high' | 'low' | 'auto';
  sizes?: string;
  sources?: PictureSource[];
};

function srcSet(image: ArtworkName) {
  return assets[image].map(version => `${version.src} ${version.width}w`).join(', ');
}

const optimizedImages: Partial<Record<ArtworkName, { src: string; width: number }[]>> = optimized;
const imagePreviews: Partial<Record<ArtworkName, string>> = placeholders;
function optimizedSrcSet(image: ArtworkName) {
  return optimizedImages[image]?.map(version => `${version.src} ${version.width}w`).join(', ');
}

export function Artwork({
  image, positionId, className, fit = 'cover', eager = false, priority,
  sizes = '(max-width: 700px) 100vw, 50vw', sources, ...props
}: Props) {
  const { page, defaults } = useCmsPage();
  const editedImages = [page, defaults].some(edit => Object.values(edit?.nodes ?? {}).some(node => node.media));
  const placeholder = editedImages ? undefined : imagePreviews[image];
  const source = assets[image].at(-1)!;
  const picture = (
    <img className="artwork-image" style={{ objectFit: fit }} src={source.src}
      srcSet={srcSet(image)} sizes={sizes} width={source.width} height={source.height}
      alt="" loading={eager ? 'eager' : 'lazy'} decoding="async"
      fetchPriority={priority ?? (eager ? 'high' : undefined)} />
  );

  return (
    <div {...props} style={placeholder ? { backgroundImage: `url("${placeholder}")`, backgroundSize: 'cover', backgroundPosition: 'center', ...props.style } : props.style}
      className={className ? `artwork-frame ${className}` : 'artwork-frame'}
      data-art-position={positionId}>
      {sources?.length || optimizedSrcSet(image) ? (
        <picture>
          {sources?.map(source => (
            <Fragment key={source.media}>
              {optimizedSrcSet(source.image) && <source type="image/avif" media={source.media} srcSet={optimizedSrcSet(source.image)} sizes={source.sizes} />}
              <source media={source.media} srcSet={srcSet(source.image)} sizes={source.sizes} />
            </Fragment>
          ))}
          {optimizedSrcSet(image) && <source type="image/avif" srcSet={optimizedSrcSet(image)} sizes={sizes} />}
          {picture}
        </picture>
      ) : picture}
    </div>
  );
}
