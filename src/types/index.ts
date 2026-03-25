export interface MovieItem {
  id: string;
  title?: string;
  image: string;
  isPremium?: boolean;
  tags?: string[];
  description?: string;
}

export interface ContentRowData {
  title: string;
  data: MovieItem[];
}
