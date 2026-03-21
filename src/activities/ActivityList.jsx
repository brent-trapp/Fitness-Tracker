import { useAuth } from "../auth/AuthContext";
import { useState } from "react";

export default function ActivityList({ activities, syncActivities }) {
  const { token, deleteAct } = useAuth();

  return (
    <ul>
      {activities.map((activity) => (
        <li key={activity.id}>
          {activity.name}{" "}
          {token ? (
            <button
              onClick={async () => {
                try {
                  await deleteAct(activity.id);
                  syncActivities();
                } catch (e) {
                  console.error(e.message);
                }
              }}
            >
              delete
            </button>
          ) : (
            ""
          )}
        </li>
      ))}
    </ul>
  );
}
