export interface Character {
  id: string;
  name: { en: string };
  age: number | null;
  status: string;
  height: string | number | null;
  birthday: { label: { en: string } } | null;
  image_url: string | null;
  extra_data: {
    origin?: string;
    epithet?: string;
    occupation?: string;
    affiliation?: string;
  } | null;
  first_episode: string | number | null;
  first_chapter: string | number | null;
  races: Race[];
}

export interface Race {
  name: { en: string };
  slug: string;
}
