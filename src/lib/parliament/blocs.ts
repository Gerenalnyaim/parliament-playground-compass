import type { Bloc, BlocRole } from "./types";

export type BlocMemberRole = "leader" | BlocRole;

/** Add/remove a member while keeping the bloc's leadership and role records valid. */
export function toggleBlocMember(bloc: Bloc, partyId: string): Bloc {
  if (bloc.partyIds.includes(partyId)) {
    const partyIds = bloc.partyIds.filter((id) => id !== partyId);
    const { [partyId]: _removed, ...roles } = bloc.roles;
    return {
      ...bloc,
      partyIds,
      leaderId: bloc.leaderId === partyId ? (partyIds[0] ?? null) : bloc.leaderId,
      roles,
    };
  }
  return { ...bloc, partyIds: [...bloc.partyIds, partyId], leaderId: bloc.leaderId ?? partyId };
}

/** Assign a member as the single leader, a junior partner or a minor partner. */
export function setBlocRole(bloc: Bloc, partyId: string, role: BlocMemberRole): Bloc {
  if (!bloc.partyIds.includes(partyId)) return bloc;
  if (role === "leader") {
    const { [partyId]: _removed, ...roles } = bloc.roles;
    return { ...bloc, leaderId: partyId, roles };
  }
  return {
    ...bloc,
    leaderId: bloc.leaderId === partyId ? (bloc.partyIds.find((id) => id !== partyId) ?? null) : bloc.leaderId,
    roles: { ...bloc.roles, [partyId]: role },
  };
}

export function blocMemberRole(bloc: Bloc, partyId: string): BlocMemberRole {
  return bloc.leaderId === partyId ? "leader" : (bloc.roles[partyId] ?? "junior");
}
