// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { WfNode } from '../types'
import type { OutPort } from './node-policy'

export interface WfNodeData {
  id?: string
  kind: WfNode['kind']
  kindLabel: string
  title: string
  ref: string
  icon: string
  hueVar: string
  runStatus: string
  runDurationLabel?: string
  outPorts: OutPort[]
  failedPort: boolean
  failedWired: boolean
  wiredPorts?: string[]
  pinned: boolean
  pinnedOutput?: boolean
  boundaryRole?: 'start' | 'finish' | 'error'
  direction?: 'TB' | 'LR'
  awaitingLabel?: string
  awaitingIcon?: string
  answerRoute?: string
  sub?: string
  summary?: string
  issue?: string
}

export interface GraphRunState {
  node: Record<string, string>
  edge: Record<string, string>
  durationMs?: Record<string, number>
  answerRoute?: Record<string, string>
}

export interface WfNoteData {
  text: string
  kind: 'note' | 'frame'
  width: number
  height: number
  color?: string
}

export interface WfContainerData {
  kind: WfNode['kind']
  label: string
  icon: string
}

export interface ContainerBox {
  x: number
  y: number
  width: number
  height: number
}

export interface DerivedContainer {
  id: string
  kind: WfNode['kind']
  members: string[]
  box: ContainerBox
}
