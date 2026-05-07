export type GestureName =
  | "open_palm"
  | "fist"
  | "pinch"
  | "pointing_up"
  | "victory"
  | "thumb_up"
  | "thumb_down"
  | "two_hands_apart"
  | "two_hands_close"
  | "zoom_in"
  | "zoom_out";

export type GestureAction = {
  gesture: GestureName;
  description: string;
  targetParameter?: string;
};

export const plannedGestureActions: GestureAction[] = [
  {
    gesture: "open_palm",
    description: "Telapak terbuka untuk menampilkan atau menyembunyikan panel variabel AR"
  },
  {
    gesture: "pointing_up",
    description: "Jari telunjuk ke atas untuk memilih variabel berikutnya"
  },
  {
    gesture: "victory",
    description: "Dua jari untuk memilih variabel sebelumnya"
  },
  {
    gesture: "thumb_up",
    description: "Jempol atas untuk menambah nilai variabel aktif"
  },
  {
    gesture: "thumb_down",
    description: "Jempol bawah untuk mengurangi nilai variabel aktif"
  },
  {
    gesture: "pinch",
    description: "Pinch ibu jari dan telunjuk untuk menampilkan panel dan mengunci fokus kontrol"
  },
  {
    gesture: "fist",
    description: "Kepalan tangan untuk menampilkan panel kontrol"
  },
  {
    gesture: "two_hands_apart",
    description: "Dua tangan menjauh untuk zoom in visualisasi AR"
  },
  {
    gesture: "two_hands_close",
    description: "Dua tangan mendekat untuk zoom out visualisasi AR"
  },
  {
    gesture: "zoom_in",
    description: "Alias gesture untuk memperbesar objek simulasi AR"
  },
  {
    gesture: "zoom_out",
    description: "Alias gesture untuk memperkecil objek simulasi AR"
  }
];
