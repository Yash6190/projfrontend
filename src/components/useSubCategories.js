import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function useSubCategories(catid) {
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSubCategories = useCallback(async () => {
    if (!catid) {
      setSubcategories([]);
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const res = await axios.get(
        `${process.env.REACT_APP_APIURL}/api/getsubcatsbycat?catid=${catid}`
      );
      if (res.data.success === 1) {
        setSubcategories(res.data.scdata);
        setError(null);
      } else {
        setSubcategories([]);
        toast.info("No subcategories found");
      }
    } catch (err) {
      setError(err);
      toast.error("Error fetching subcategories: " + err.message);
    } finally {
      setLoading(false);
    }
  }, [catid]);

  useEffect(() => {
    fetchSubCategories();
  }, [fetchSubCategories]);

  return { subcategories, loading, error, fetchSubCategories };
}

export default useSubCategories;
