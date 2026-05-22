import toast from "react-hot-toast";

import Button from "../../components/common/Button";
import Input from "../../components/common/Input";

import { useAppSelector } from "../../hooks/reduxHooks";
import PageContainer from "../../components/common/PageContainer";

const ProfilePage = () => {
  const { user } = useAppSelector(
    (state) => state.auth
  );

  const handleUpdateProfile = () => {
    toast.success("Profile updated successfully");
  };

  return (
  <PageContainer className="max-w-3xl">
      <h1 className="text-3xl font-bold mb-6">
        My Profile
      </h1>

      <div className="bg-white rounded-2xl border shadow-sm p-6">

        <div className="flex items-center gap-6 mb-8">

          <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold">
            {user?.name?.charAt(0)}
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              {user?.name}
            </h2>

            <p className="text-gray-500">
              {user?.email}
            </p>

            <p className="text-sm text-blue-600 mt-1">
              Role: {user?.role}
            </p>
          </div>

        </div>

        <div className="space-y-4">

          <Input
            label="Full Name"
            value="Raman"
            readOnly
          />

          <Input
            label="Email"
            value="admin@gmail.com"
            readOnly
          />

          <Input
            label="Phone Number"
            placeholder="Enter phone number"
          />

          <Input
            label="Address"
            placeholder="Enter address"
          />

          <Button
            title="Update Profile"
            onClick={handleUpdateProfile}
          />

        </div>

      </div>
    </PageContainer>
  );
};

export default ProfilePage;