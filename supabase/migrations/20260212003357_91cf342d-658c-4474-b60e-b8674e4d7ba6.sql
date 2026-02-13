
CREATE TABLE public.bookings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  adults INTEGER NOT NULL DEFAULT 2,
  children INTEGER NOT NULL DEFAULT 0,
  room_type TEXT NOT NULL DEFAULT 'standard',
  total_price NUMERIC NOT NULL DEFAULT 0,
  special_requests TEXT,
  status TEXT NOT NULL DEFAULT 'new'
);

ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert bookings (public booking form)
CREATE POLICY "Anyone can create bookings"
  ON public.bookings
  FOR INSERT
  WITH CHECK (true);

-- Only allow reading own booking by email (for now, public insert is sufficient)
CREATE POLICY "Bookings are not publicly readable"
  ON public.bookings
  FOR SELECT
  USING (false);
