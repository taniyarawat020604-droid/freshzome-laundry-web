// Curated stock photography used as temporary placeholders.
// These are NOT photographs of Freshzone's actual staff or facilities —
// swap for real Freshzone photography (from Instagram or on-site shoots)
// once the business can supply it.

function unsplash(id: string, w = 1600, q = 80) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}

export const images = {
  hero: unsplash("1567113463300-102a7eb3cb26", 1800),
  heroSecondary: unsplash("1635274605638-d44babc08a4f", 1200),

  washFold: unsplash("1635274605638-d44babc08a4f"),
  dryCleaning: unsplash("1686178827149-6d55c72d81df"),
  steamIron: unsplash("1742344334557-f37e92d9ca87"),
  shoeCleaning: unsplash("1460353581641-37baddab0fa2"),
  woolens: unsplash("1574201635302-388dd92a4c3f"),
  bridal: unsplash("1600091166971-7f9faad6c1e2"),

  whyChoose: unsplash("1787168295699-03aed18d17d4", 1400),
  commercialPrimary: unsplash("1604335398980-ededcadcc37d", 1800),
  commercialSecondary: unsplash("1668417863230-64f268d1d252", 1200),

  finalCta: unsplash("1699797467199-6bdf301649e8", 1800),

  gallery: [
    unsplash("1604335398980-ededcadcc37d", 1200),
    unsplash("1763495195143-f3d6650630f9", 1200),
    unsplash("1765015981399-8d024b928fb2", 1200),
    unsplash("1666934209606-a955a12edd63", 1200),
    unsplash("1643313260651-9c335822ecde", 1200),
    unsplash("1611911813383-67769b37a149", 1200),
    unsplash("1604335399105-a0c585fd81a1", 1200),
    unsplash("1619032209422-fc090f6a3f5f", 1200),
  ],
};
