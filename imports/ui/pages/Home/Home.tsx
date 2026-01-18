import React, { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Meteor } from 'meteor/meteor';
import { useFind, useSubscribe } from 'meteor/react-meteor-data';
import { RoomsCollection } from '../../../api/room/rooms';
import { FormInput } from '../../shared/FormInput/FormInput';
import { SubmitButton } from '../../shared/SubmitButton/SubmitButton';
import { ROUTES } from '/imports/constants/routes.constants';
import { ROOM_STATUS } from '/imports/constants/rooms.constants';
import type { CreateRoomFormData } from './types';

export const Home = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<CreateRoomFormData>({
    name: '',
  });
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const isLoading = useSubscribe('rooms');
  const rooms = useFind(() => RoomsCollection.find({ status: ROOM_STATUS.WAITING }));

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const roomId = await new Promise<string>((resolve, reject) => {
        Meteor.call('rooms.create', formData.name, (err: Error | Meteor.Error, result: string) => {
          if (err) {
            reject(err);
          } else {
            resolve(result);
          }
        });
      });

      setFormData({ name: '' });
      navigate(ROUTES.ROOM.replace(':id', roomId));
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else if (err && typeof err === 'object' && 'reason' in err) {
        setError(err.reason as string);
      } else {
        setError('Failed to create room');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRoomClick = (roomId: string | undefined) => () => {
    if (roomId) {
      navigate(ROUTES.ROOM.replace(':id', roomId));
    }
  };

  if (isLoading()) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Tic Tac Toe</h1>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Create Room</h2>
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="max-w-md">
          <FormInput
            id="name"
            name="name"
            type="text"
            label="Room Name"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={loading}
          />
          <SubmitButton loading={loading} loadingText="Creating...">
            Create Room
          </SubmitButton>
        </form>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Available Rooms</h2>
        {rooms.length === 0 ? (
          <p className="text-gray-600">No rooms available. Create one above!</p>
        ) : (
          <div className="grid gap-4">
            {rooms.map(({ _id, name, players, status }) => (
              <div
                key={_id}
                className="bg-white p-4 rounded-lg shadow border border-gray-200 cursor-pointer hover:shadow-lg transition-shadow"
                onClick={handleRoomClick(_id)}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-lg">{name}</h3>
                    <p className="text-sm text-gray-600">
                      Players: {players.length}/2
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded text-sm font-medium">
                    {status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
