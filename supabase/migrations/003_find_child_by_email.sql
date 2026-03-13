-- Function to find a kid profile by email (for parent linking)
-- This safely joins auth.users with profiles so the client doesn't need direct auth access.

CREATE OR REPLACE FUNCTION find_child_by_email(child_email TEXT)
RETURNS TABLE (id UUID, display_name TEXT) AS $$
BEGIN
  RETURN QUERY
  SELECT p.id, p.display_name
  FROM auth.users u
  JOIN profiles p ON p.id = u.id
  WHERE u.email = child_email
    AND p.role = 'kid'
  LIMIT 1;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
