/*import { useState, useEffect } from 'react';
import { openDB } from 'idb';

const DB_NAME = 'DisasterAppDB';
const DB_VERSION = 1;
const REPORTS_STORE = 'pendingReports';

export const useOfflineSync = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [pendingReports, setPendingReports] = useState([]);

  // Initialize IndexedDB
  const initDB = async () => {
    return openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(REPORTS_STORE)) {
          db.createObjectStore(REPORTS_STORE, { keyPath: 'id', autoIncrement: true });
        }
      },
    });
  };

  // Save report offline
  const saveReportOffline = async (reportData) => {
    const db = await initDB();
    const tx = db.transaction(REPORTS_STORE, 'readwrite');
    await tx.objectStore(REPORTS_STORE).add({
      ...reportData,
      timestamp: Date.now(),
      synced: false,
    });
    await tx.done;
    loadPendingReports();
  };

  // Load pending reports
  const loadPendingReports = async () => {
    const db = await initDB();
    const reports = await db.getAll(REPORTS_STORE);
    setPendingReports(reports.filter(r => !r.synced));
  };

  // Sync pending reports when online
  const syncPendingReports = async () => {
    if (!isOnline) return;

    const db = await initDB();
    const reports = await db.getAll(REPORTS_STORE);
    const unsynced = reports.filter(r => !r.synced);

    for (const report of unsynced) {
      try {
        // Call your API to sync
        const response = await fetch('/api/reports', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(report),
        });

        if (response.ok) {
          // Mark as synced
          const tx = db.transaction(REPORTS_STORE, 'readwrite');
          await tx.objectStore(REPORTS_STORE).put({ ...report, synced: true });
          await tx.done;
        }
      } catch (error) {
        console.error('Sync failed for report:', report.id);
      }
    }

    loadPendingReports();
  };

  // Online/offline status detection
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      syncPendingReports();
    };
    
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    loadPendingReports();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return {
    isOnline,
    pendingReports,
    saveReportOffline,
    syncPendingReports,
  };
};*/
import { useState, useEffect } from 'react';
import { openDB } from 'idb';

const DB_NAME = 'DisasterAppDB';
const DB_VERSION = 1;
const REPORTS_STORE = 'pendingReports';

const useOfflineSync = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [pendingReports, setPendingReports] = useState([]);

  const initDB = async () => {
    return openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(REPORTS_STORE)) {
          db.createObjectStore(REPORTS_STORE, { keyPath: 'id', autoIncrement: true });
        }
      },
    });
  };

  const saveReportOffline = async (reportData) => {
    const db = await initDB();
    const tx = db.transaction(REPORTS_STORE, 'readwrite');
    await tx.objectStore(REPORTS_STORE).add({
      ...reportData,
      timestamp: Date.now(),
      synced: false,
    });
    await tx.done;
    loadPendingReports();
  };

  const loadPendingReports = async () => {
    const db = await initDB();
    const reports = await db.getAll(REPORTS_STORE);
    setPendingReports(reports.filter(r => !r.synced));
  };

  const syncPendingReports = async () => {
    if (!isOnline) return;

    const db = await initDB();
    const reports = await db.getAll(REPORTS_STORE);
    const unsynced = reports.filter(r => !r.synced);

    for (const report of unsynced) {
      try {
        const response = await fetch('/api/reports', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(report),
        });

        if (response.ok) {
          const tx = db.transaction(REPORTS_STORE, 'readwrite');
          await tx.objectStore(REPORTS_STORE).put({ ...report, synced: true });
          await tx.done;
        }
      } catch (error) {
        console.error('Sync failed for report:', report.id);
      }
    }

    loadPendingReports();
  };

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      syncPendingReports();
    };

    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    loadPendingReports();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return {
    isOnline,
    pendingReports,
    saveReportOffline,
    syncPendingReports,
  };
};

export default useOfflineSync;
