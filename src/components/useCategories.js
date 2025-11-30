import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { toast } from "react-toastify";


function useCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Create fetchCategories as a standalone function that can be called manually
  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      const apiresp = await axios.get(`${process.env.REACT_APP_APIURL}/api/getallcat`);
      if (apiresp.data.success === 1) {
        setCategories(apiresp.data.cdata);
      } else {
        setCategories([]);
      }
    } catch (e) {
      setError(e);
      toast.error("Error Occurred: " + e.message);
    } finally {
      setLoading(false);
    }
  }, []); // Empty dependency array since it doesn't depend on any external values

  // Fetch on mount
  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // Return fetchCategories so it can be called manually
  return { categories, loading, error, fetchCategories };
}

export default useCategories;