export interface ReviewItem {
  id: number;
  company_name: string;
  client_name: string;
  designation: string;
  company_logo_text: string;
  review: string;
  rating: number;
  avatar: string;
  status: "active" | "draft";
  created_at: string;
}

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 1,
    company_name: "Agappe Precision Industries",
    company_logo_text: "AGAPPE",
    client_name: "Thomas John",
    designation: "Managing Director, Agappe Plastic Works",
    review:
      "Flowzen CRM & ERP offers us shop-floor technology that allows us to be more proactive and insight-driven, with all BOM raw materials, WIP job-cards, and GST e-way dispatch in a single place. With our complete manufacturing business under control, our shop-floor productivity is up by 82% over the last year.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    status: "active",
    created_at: "2026-11-20T10:00:00Z",
  },
  {
    id: 2,
    company_name: "Simplify9 Corporate B2B",
    company_logo_text: "SIMPLIFY9",
    client_name: "Samer Zughul",
    designation: "Managing Partner, Simplify9 Consulting",
    review:
      "Flowzen CRM is incredibly user-friendly and customizable. Its visual Kanban pipeline makes it easy to navigate and automate follow-ups. The WhatsApp Business API integration and quotation generator were standouts, providing clear visibility that helped our sales reps close deals 3x faster.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    status: "active",
    created_at: "2026-11-22T14:30:00Z",
  },
  {
    id: 3,
    company_name: "Minor Specialty Clinics & Hospitals",
    company_logo_text: "MINOR CLINICS",
    client_name: "Dr. Olga Kovshanova",
    designation: "Director of Operations, Minor Healthcare Group",
    review:
      "Flowzen EHR helped us automate our clinical appointments and patient queues after we implemented workflow triggers. Automated WhatsApp prescription reminders cut patient no-shows by 60%. Privacy and ABDM compliance were essential for us, and Flowzen addressed it all seamlessly.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    status: "active",
    created_at: "2026-11-25T09:15:00Z",
  },
  {
    id: 4,
    company_name: "Ariohs7 Optical Chains",
    company_logo_text: "ARIOHS7",
    client_name: "Ari Daniel Hernandez",
    designation: "Marketing & Retail Director, Ariohs7 Opticals",
    review:
      "I'm overall very satisfied with Flowzen Optical POS & CRM. The lens lab outward outward dispatch and barcode inventory have significantly enhanced the potential for effective team collaboration across our 16 retail optical branches. It's a true operational game changer.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    status: "active",
    created_at: "2026-11-27T11:45:00Z",
  },
];
