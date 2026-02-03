export interface Database {
  public: {
    Tables: {
      my_claims: {
        Row: {
          id: string;
          user_id: string;
          claim_type: string;
          status: string;
          points_used: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['my_claims']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['my_claims']['Insert']>;
      };
      catalogue: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          points_required: number;
          image_url: string | null;
          category: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['catalogue']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['catalogue']['Insert']>;
      };
      leaderboard: {
        Row: {
          id: string;
          user_id: string;
          user_name: string;
          rank: number;
          points: number;
          period: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['leaderboard']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['leaderboard']['Insert']>;
      };
      spin_and_win: {
        Row: {
          id: string;
          user_id: string;
          spin_result: string;
          prize: string | null;
          points_won: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['spin_and_win']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['spin_and_win']['Insert']>;
      };
      promotional_offers: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          image_url: string | null;
          valid_from: string;
          valid_until: string;
          points_bonus: number | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['promotional_offers']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['promotional_offers']['Insert']>;
      };
    };
  };
}
