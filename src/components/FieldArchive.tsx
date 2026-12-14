import { FIELD_PHOTOS } from '@/data/catalog';
import { PhotoFrame } from '@/components/PhotoFrame';

export function FieldArchive() {
  return (
    <section className="is-dark" style={{ paddingTop: '4rem' }}>
      <div
        className="wrap"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <div className="eyebrow label">From the field</div>
          <h2 className="d-lg">
            Tested on
            <br />
            real bites
          </h2>
        </div>
        <a className="btn" href="#contact">
          Read testimonials →
        </a>
      </div>
      <div className="field" id="field">
        {FIELD_PHOTOS.map((file, i) => (
          <PhotoFrame key={file} file={file} shot={`FIELD PHOTO 0${i + 1}`} />
        ))}
      </div>
    </section>
  );
}
