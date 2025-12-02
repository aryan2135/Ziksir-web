import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import axios from "axios";
import {useToast} from "@/components/ui/use-toast";
// Ensure cookies are sent with requests
axios.defaults.withCredentials = true;

const Users = () => {
  const { toast } = useToast();
  const [users, setUsers] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const USERS_PER_PAGE = 10;

  const API = import.meta.env.VITE_API_URI + "/api/user";

  const fetchUserCount = async () => {
    try {
      const { data } = await axios.get(`${API}/count`);
      setTotalUsers(data.totalUsers);
    } catch {
      console.error("Error fetching user count");
    }
  };

  const fetchAllUsers = async () => {
    try {
      const { data } = await axios.get(API);
      setUsers(data || []);
    } catch {
      console.warn("Users list endpoint not available");
      setUsers([]);
    }
  };

  const handleDelete = async (userId) => {
    try {
      await axios.delete(`${API}/${userId}`);
      setUsers((prev) => prev.filter((u) => u._id !== userId));
      fetchUserCount();
      setOpenDialog(false);
      toast({
        title: "User Deleted",
        description: "The user has been successfully deleted.",
      });
    } catch (err) {
      console.error("Error deleting user:", err);
      toast({
        title: "Error",
        description: "Failed to delete user.",
        variant: "destructive",
      });
    }
  };

  const handleMakeProfessor = async (userId) => {
  try {
    const token = localStorage.getItem("token");

    await axios.put(
      `${API}/make-professor/${userId}`,
      {},
      {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchAllUsers();
    setOpenDialog(false);
    toast({
      title: "Success!",
      description: "User promoted to Professor successfully.",
      variant: "success",
    });
  } catch (err) {
    console.error("Promote failed:", err?.response?.status, err?.response?.data);
    toast({
      title: "Promotion failed",
      description: err?.response?.data?.message || "Failed to promote user.",
      variant: "destructive",
    });
  }
};


  useEffect(() => {
    fetchUserCount();
    fetchAllUsers();
  }, []);

  const filteredUsers = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  );

  const startIndex = (currentPage - 1) * USERS_PER_PAGE;
  const paginatedUsers = filteredUsers.slice(
    startIndex,
    startIndex + USERS_PER_PAGE
  );
  const totalPages = Math.ceil(filteredUsers.length / USERS_PER_PAGE);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h2 className="text-3xl font-bold text-foreground">Registered Users</h2>
        <Button className="w-full sm:w-auto">Add Professor</Button>
      </div>

      <Input
        type="text"
        placeholder="Search users by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="max-w-sm"
      />

      <Card>
        <CardHeader>
          <CardTitle>User Details</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg font-medium mb-4">
            Total Registered Users: {totalUsers}
          </p>

          {paginatedUsers.length === 0 ? (
            <p className="text-muted-foreground">No matching users found.</p>
          ) : (
            <div className="space-y-3">
              {paginatedUsers.map((user) => (
                <div
                  key={user._id}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 bg-secondary rounded-lg"
                >
                  <div className="truncate">
                    <h4 className="font-semibold truncate">{user.name}</h4>
                    <p className="text-sm text-muted-foreground truncate">
                      {user.email} • {user.role}
                    </p>
                  </div>

                  <div className="flex gap-2 mt-2 sm:mt-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedUser(user);
                        setOpenDialog(true);
                      }}
                    >
                      Actions
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-4">
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
              >
                Prev
              </Button>
              {Array.from({ length: totalPages }, (_, i) => (
                <Button
                  key={i}
                  variant={currentPage === i + 1 ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </Button>
              ))}
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dialog for actions */}
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Manage User</DialogTitle>
          </DialogHeader>
          <p>
            What do you want to do with{" "}
            <span className="font-semibold">{selectedUser?.name}</span>?
          </p>
          <DialogFooter className="flex justify-end gap-2 mt-4">
            <Button
              variant="destructive"
              onClick={() => handleDelete(selectedUser._id)}
            >
              Delete
            </Button>
            <Button onClick={() => handleMakeProfessor(selectedUser._id)}>
              Make Professor
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Users;
