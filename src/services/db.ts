import { 
  collection, 
  getDocs, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  limit, 
  Timestamp,
  doc,
  getDoc
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { Artist, Video, worshipEvent, Reservation, ContactMessage } from '../types';

export const getArtists = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'artists'));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Artist));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'artists');
    return [];
  }
};

export const getVideos = async (featured = false) => {
  try {
    const coll = collection(db, 'videos');
    const q = featured ? query(coll, limit(6)) : query(coll);
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Video));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'videos');
    return [];
  }
};

export const getEvents = async () => {
  try {
    const querySnapshot = await getDocs(query(collection(db, 'events'), orderBy('date', 'asc')));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as worshipEvent));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'events');
    return [];
  }
};

export const getEventById = async (id: string) => {
  try {
    const docRef = doc(db, 'events', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as worshipEvent;
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `events/${id}`);
    return null;
  }
};

export const createReservation = async (data: Omit<Reservation, 'id' | 'createdAt'>) => {
  try {
    const docRef = await addDoc(collection(db, 'reservations'), {
      ...data,
      createdAt: Timestamp.now().toDate().toISOString(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'reservations');
  }
};

export const createContact = async (data: Omit<ContactMessage, 'id' | 'createdAt'>) => {
  try {
    const docRef = await addDoc(collection(db, 'contacts'), {
      ...data,
      createdAt: Timestamp.now().toDate().toISOString(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'contacts');
  }
};
