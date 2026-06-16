import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { deleteRecord, getRecord, listAuditEvents, listModules, listNotifications, listRecords, saveRecord, type RecordFilters } from './api';
import { queryKeys } from '../../lib/query/queryClient';
import type { InventoryRecord } from '../../types/domain';

export function useModules() {
  return useQuery({ queryKey: queryKeys.modules, queryFn: listModules });
}

export function useRecords(moduleId: string, filters: RecordFilters) {
  return useQuery({ queryKey: [...queryKeys.records(moduleId), filters], queryFn: () => listRecords(moduleId, filters) });
}

export function useRecord(moduleId: string, id: string) {
  return useQuery({ queryKey: queryKeys.record(moduleId, id), queryFn: () => getRecord(moduleId, id), enabled: Boolean(id) });
}

export function useSaveRecord(moduleId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (record: Partial<InventoryRecord>) => saveRecord(record),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.records(moduleId) });
      toast.success('Record saved');
    },
  });
}

export function useDeleteRecord(moduleId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteRecord,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.records(moduleId) });
      toast.success('Record deleted');
    },
  });
}

export function useAuditEvents() {
  return useQuery({ queryKey: queryKeys.audit, queryFn: listAuditEvents });
}

export function useNotifications() {
  return useQuery({ queryKey: queryKeys.notifications, queryFn: listNotifications });
}
