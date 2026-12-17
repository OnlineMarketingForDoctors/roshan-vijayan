/**
 * Before & after cases, grouped by procedure.
 *
 * These are patient photographs held in the repository rather than in Sanity,
 * so the gallery renders without a CMS round trip. Every pair is 800x680, which
 * is what lets the reveal slider line the two frames up exactly.
 *
 * beforeLabel/afterLabel exist because not every pair is a plain before/after:
 * one case is photographed during the procedure, and one after is at one week.
 * Those read as they were taken rather than being flattened into Before/After.
 *
 * An entry is one before/after pair, not one person, so nothing should present
 * these counts as a number of patients. Captions should only say "Patient
 * one/two" where the images really are different people — arm lift used to
 * carry a second pair that was another view of the same patient, and it read
 * as a second case.
 */

export type BAPatient = {
  /** short caption shown under the card */
  caption: string
  beforeUrl: string
  afterUrl: string
  /** defaults to Before/After */
  beforeLabel?: string
  afterLabel?: string
}

export type BAProcedure = {
  slug: string
  title: string
  /** grouping shown as a heading in the procedure menu */
  area: string
  /**
   * Slugs of the Sanity procedure pages this case belongs on. Several
   * reconstruction cases share the skin cancer page, and the one
   * blepharoplasty page carries both lid cases, so this is many-to-many
   * rather than a slug match.
   */
  procedureSlugs: string[]
  patients: BAPatient[]
  /**
   * One note about the patient, shown once beside their cases rather than
   * under each frame. Several entries here are different views of one person,
   * so what is true of them is true of the whole group, not of one slider.
   */
  note?: string
}

const img = (slug: string, kind: 'before' | 'after') => `/images/ba/${slug}-${kind}.jpg`

export const BA_PROCEDURES: BAProcedure[] = [
  {
    slug: 'breast-reduction',
    title: 'Breast Reduction',
    area: 'Breast',
    procedureSlugs: ['breast-reduction'],
    patients: [
      {
        caption: 'Bilateral breast reduction · Patient one',
        beforeUrl: img('breast-reduction-1', 'before'),
        afterUrl: img('breast-reduction-1', 'after'),
      },
      {
        caption: 'Bilateral breast reduction · Patient two',
        beforeUrl: img('breast-reduction-2', 'before'),
        afterUrl: img('breast-reduction-2', 'after'),
      },
    ],
  },
  {
    slug: 'breast-explant-mastopexy',
    title: 'Explant & Mastopexy',
    area: 'Breast',
    procedureSlugs: ['breast-lift'],
    patients: [
      {
        caption: 'Bilateral explant with mastopexy · One week after surgery',
        beforeUrl: img('breast-explant-1', 'before'),
        afterUrl: img('breast-explant-1', 'after'),
        afterLabel: '1 week after',
      },
    ],
  },
  {
    slug: 'breast-lift',
    title: 'Breast Lift',
    area: 'Breast',
    procedureSlugs: [],
    patients: [
      {
        caption: 'Bilateral mastopexy without implants \u00b7 Six weeks after surgery',
        beforeUrl: img('breast-lift-1', 'before'),
        afterUrl: img('breast-lift-1', 'after'),
        afterLabel: '6 weeks after',
      },
    ],
  },
  {
    slug: 'arm-lift',
    title: 'Arm Lift',
    area: 'Body',
    procedureSlugs: ['arm-lift'],
    patients: [
      {
        caption: 'Bilateral arm reduction',
        beforeUrl: img('arm-lift-1', 'before'),
        afterUrl: img('arm-lift-1', 'after'),
      },
    ],
  },
  {
    slug: 'thigh-reduction',
    title: 'Thigh Reduction',
    area: 'Body',
    procedureSlugs: ['thigh-lift'],
    patients: [
      {
        caption: 'Bilateral thigh reduction',
        beforeUrl: img('thigh-reduction-1', 'before'),
        afterUrl: img('thigh-reduction-1', 'after'),
      },
    ],
  },
  {
    slug: 'upper-and-lower-lid-blepharoplasty',
    title: 'Upper & Lower Lid Blepharoplasty',
    area: 'Face',
    procedureSlugs: ['upper-and-lower-lid-blepharoplasty'],
    patients: [
      {
        caption: 'Upper and lower lid blepharoplasty',
        beforeUrl: img('upper-lower-bleph-1', 'before'),
        afterUrl: img('upper-lower-bleph-1', 'after'),
      },
      {
        caption: 'Upper and lower lid blepharoplasty \u00b7 Patient two',
        beforeUrl: img('upper-lower-bleph-2', 'before'),
        afterUrl: img('upper-lower-bleph-2', 'after'),
      },
    ],
  },
  {
    slug: 'lower-blepharoplasty',
    title: 'Lower Blepharoplasty',
    area: 'Face',
    procedureSlugs: ['upper-and-lower-lid-blepharoplasty'],
    patients: [
      {
        caption: 'Lower lid blepharoplasty',
        beforeUrl: img('lower-bleph-1', 'before'),
        afterUrl: img('lower-bleph-1', 'after'),
      },
    ],
  },
  {
    slug: 'skin-tumour-and-blepharoplasty',
    title: 'Skin Tumour & Upper Blepharoplasty',
    area: 'Skin & Reconstruction',
    procedureSlugs: ['aesthetic-repair-and-reconstruction-after-skin-cancer-removal', 'upper-and-lower-lid-blepharoplasty'],
    patients: [
      {
        caption: 'Skin tumour excision with bilateral upper blepharoplasty',
        beforeUrl: img('skin-tumour-bleph-1', 'before'),
        afterUrl: img('skin-tumour-bleph-1', 'after'),
      },
    ],
  },
  {
    slug: 'skin-tumour-surgery',
    title: 'Skin Tumour Surgery',
    area: 'Skin & Reconstruction',
    procedureSlugs: ['aesthetic-repair-and-reconstruction-after-skin-cancer-removal'],
    patients: [
      {
        caption: 'Skin tumour excision and reconstruction',
        beforeUrl: img('skin-tumour-1', 'before'),
        afterUrl: img('skin-tumour-1', 'after'),
      },
    ],
  },
  {
    slug: 'cheek-tumour',
    title: 'Cheek Tumour',
    area: 'Skin & Reconstruction',
    procedureSlugs: ['aesthetic-repair-and-reconstruction-after-skin-cancer-removal'],
    patients: [
      {
        caption: 'Cheek tumour excision and reconstruction',
        beforeUrl: img('cheek-tumour-1', 'before'),
        afterUrl: img('cheek-tumour-1', 'after'),
      },
    ],
  },
  {
    slug: 'forehead-flap',
    title: 'Forehead Flap',
    area: 'Skin & Reconstruction',
    procedureSlugs: ['aesthetic-repair-and-reconstruction-after-skin-cancer-removal'],
    patients: [
      {
        caption: 'Forehead flap reconstruction',
        beforeUrl: img('forehead-flap-1', 'before'),
        afterUrl: img('forehead-flap-1', 'after'),
      },
    ],
  },
  {
    slug: 'cervicofacial-flap',
    title: 'Cervicofacial Flap',
    area: 'Skin & Reconstruction',
    procedureSlugs: ['aesthetic-repair-and-reconstruction-after-skin-cancer-removal'],
    patients: [
      {
        caption: 'Cervicofacial flap reconstruction · Shown during surgery and healed',
        beforeUrl: img('cervicofacial-flap-1', 'before'),
        afterUrl: img('cervicofacial-flap-1', 'after'),
        beforeLabel: 'During',
      },
    ],
  },
  {
    slug: 'nasolabial-flap',
    title: 'Nasolabial Flap',
    area: 'Skin & Reconstruction',
    procedureSlugs: ['aesthetic-repair-and-reconstruction-after-skin-cancer-removal'],
    patients: [
      {
        caption: 'Nasolabial flap reconstruction',
        beforeUrl: img('nasolabial-flap-1', 'before'),
        afterUrl: img('nasolabial-flap-1', 'after'),
      },
    ],
  },
  {
    // Reconstructive contouring of the nose, not a cosmetic rhinoplasty, so
    // procedureSlugs deliberately leaves the rhinoplasty page out.
    slug: 'nose-contouring',
    title: 'Nose Contouring',
    area: 'Skin & Reconstruction',
    procedureSlugs: ['aesthetic-repair-and-reconstruction-after-skin-cancer-removal'],
    patients: [
      {
        caption: 'Nose contouring \u00b7 Patient one',
        beforeUrl: img('nose-contouring-1', 'before'),
        afterUrl: img('nose-contouring-1', 'after'),
      },
      {
        caption: 'Nose contouring \u00b7 Patient two',
        beforeUrl: img('nose-contouring-2', 'before'),
        afterUrl: img('nose-contouring-2', 'after'),
      },
      {
        caption: 'Nose contouring \u00b7 Patient three',
        beforeUrl: img('nose-contouring-3', 'before'),
        afterUrl: img('nose-contouring-3', 'after'),
      },
      {
        // the same man in profile, not a fourth patient
        caption: 'Nose contouring \u00b7 Patient three \u00b7 Left profile',
        beforeUrl: img('nose-contouring-4', 'before'),
        afterUrl: img('nose-contouring-4', 'after'),
      },
    ],
  },
  {
    // A skin cancer case that happens to be on the ear; it does not belong on
    // the prominent ear correction page, which is cosmetic otoplasty.
    slug: 'skin-tumour-ear',
    title: 'Skin Tumour \u00b7 Ear',
    area: 'Skin & Reconstruction',
    procedureSlugs: ['aesthetic-repair-and-reconstruction-after-skin-cancer-removal'],
    patients: [
      {
        caption:
          'Skin tumour excision and reconstruction \u00b7 Ear \u00b7 Shown during surgery and after',
        beforeUrl: img('skin-tumour-ear-1', 'before'),
        afterUrl: img('skin-tumour-ear-1', 'after'),
        beforeLabel: 'During',
      },
    ],
  },
  {
    // Gallery only. procedureSlugs is deliberately empty, which is what keeps
    // these two views off the male gynaecomastia reduction procedure page.
    slug: 'gynaecomastia-reduction',
    title: 'Gynaecomastia Reduction',
    area: 'Body',
    procedureSlugs: [],
    patients: [
      {
        caption: 'Gynaecomastia Reduction \u00b7 Patient one',
        beforeUrl: img('gynaecomastia-reduction-1', 'before'),
        afterUrl: img('gynaecomastia-reduction-1', 'after'),
      },
      {
        // the same man at a three-quarter angle, not a second patient
        caption: 'Gynaecomastia Reduction \u00b7 Patient one \u00b7 Oblique',
        beforeUrl: img('gynaecomastia-reduction-2', 'before'),
        afterUrl: img('gynaecomastia-reduction-2', 'after'),
      },
      {
        caption: 'Left-sided gynaecomastia reduction \u00b7 Patient two',
        beforeUrl: img('gynaecomastia-reduction-3', 'before'),
        afterUrl: img('gynaecomastia-reduction-3', 'after'),
        afterLabel: '4 months after',
      },
      {
        // the same man as the frame above, turned to show the treated side
        caption: 'Left-sided gynaecomastia reduction \u00b7 Patient two \u00b7 Oblique',
        beforeUrl: img('gynaecomastia-reduction-4', 'before'),
        afterUrl: img('gynaecomastia-reduction-4', 'after'),
        afterLabel: '4 months after',
      },
    ],
  },
  {
    // Gallery only, as above: procedureSlugs stays empty so these two views
    // never reach the facelift procedure page.
    slug: 'face-and-neck-lift',
    title: 'Face and Neck Lift',
    area: 'Face',
    procedureSlugs: [],
    note:
      'This patient underwent facelift surgery many years ago, elsewhere. For this revision face and neck lift she wanted a very natural, subtle result with more cheek fullness, and not to look overly \'done\'.',
    patients: [
      {
        caption: 'Face and Neck Lift \u00b7 Patient one',
        beforeUrl: img('face-and-neck-lift-1', 'before'),
        afterUrl: img('face-and-neck-lift-1', 'after'),
      },
      {
        // the same woman at a three-quarter angle, not a second patient
        caption: 'Face and Neck Lift \u00b7 Patient one \u00b7 Right 3/4',
        beforeUrl: img('face-and-neck-lift-2', 'before'),
        afterUrl: img('face-and-neck-lift-2', 'after'),
      },
      {
        // and the opposite side, still the same woman
        caption: 'Face and Neck Lift \u00b7 Patient one \u00b7 Left profile',
        beforeUrl: img('face-and-neck-lift-3', 'before'),
        afterUrl: img('face-and-neck-lift-3', 'after'),
      },
    ],
  },
]

/** cases to show on a given Sanity procedure page, in BA_PROCEDURES order */
export function baForProcedure(procedureSlug: string): BAProcedure[] {
  return BA_PROCEDURES.filter((p) => p.procedureSlugs.includes(procedureSlug))
}
