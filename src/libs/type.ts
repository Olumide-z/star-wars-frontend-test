
export interface Starship {
  name: string;
  model: string;
  starship_class: string;
  passengers: string;
  url: string,
  length: string;
  films: string[];
}

export interface StarshipResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Starship[];
}
