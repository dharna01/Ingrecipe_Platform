import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { User, Mail, IdCard } from "lucide-react";

const MyProfile = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      const token = JSON.parse(localStorage.getItem('token'));
      
      if (!token) {
        throw new Error('Authentication token not found');
      }

      const response = await axios.post(
        'http://localhost:3000/user/profile',
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setData(response.data.data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch profile data');
      console.error("Error while fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (error) {
    return (
      <Alert variant="destructive" className="max-w-md mx-auto mt-4">
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  return (
    <>
    <div className="h-[100px]"></div>
    <Card className="max-w-md mx-auto mt-8 shadow-lg mb-20">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">My Profile</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <User className="h-5 w-5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-medium">{data?.name || 'N/A'}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">{data?.email || 'N/A'}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <IdCard className="h-5 w-5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-500">ID</p>
                <p className="font-medium">{data?.id || 'N/A'}</p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
    </>
  );
};

export default MyProfile;