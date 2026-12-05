import type { Artifact, Illustration } from '../engine/types'
import { Dialog } from './Dialog'

export function ArtifactDetail({ artifact, art, close }: {
  artifact: Artifact; art: Illustration; close: () => void
}) {
  const [x, y, width, height] = artifact.detail.crop ?? [0, 0, 1, 1]
  return (
    <Dialog className="dialog--artifact" title={artifact.title} close={close}>
      <div className="artifact__painting" style={{ aspectRatio: art.size[0] * width / (art.size[1] * height) }}>
        <img src={art.file} alt={artifact.title} draggable={false}
          style={{ width: `${100 / width}%`, height: `${100 / height}%`, left: `${-100 * x / width}%`, top: `${-100 * y / height}%` }} />
      </div>
      <div className="artifact__text">
        <p>{artifact.historical}</p>
        {artifact.memory && <blockquote>{artifact.memory}</blockquote>}
      </div>
    </Dialog>
  )
}
