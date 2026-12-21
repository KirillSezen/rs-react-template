export interface Character {
  id: string;
  name: { en: string };
  age: number;
  status: string;
  height: string;
  birthday: { label: { en: string } };
  image_url: string;
  extra_data: {
    origin: string;
    epithet: string;
    occupation: string;
    affiliation: string;
  };
  first_episode: string;
  first_chapter: string;
  races: Race[];
}

export interface Race {
  name: { en: string };
  slug: string;
}
