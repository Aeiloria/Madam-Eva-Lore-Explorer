import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CONSPIRACY_EDGES,
  CONSPIRACY_NODES,
  type ConspiracyCluster,
} from '../data/evaLore';
import type { DeepChamberKey } from './VardoParlorChamber';

const CLUSTER_TABS: Array<{ id: ConspiracyCluster; label: string }> = [
  { id: 'all', label: 'All Threads' },
  { id: 'dukkar', label: 'Dukkar Conspiracy' },
  { id: 'fanes', label: 'Three Fanes' },
  { id: 'zarovich', label: 'Von Zarovich Blood' },
];

interface ConspiracyBoardSectionProps {
  onDiveToChamber?: (chamber: DeepChamberKey) => void;
}

export function ConspiracyBoardSection({
  onDiveToChamber,
}: ConspiracyBoardSectionProps) {
  const [cluster, setCluster] = useState<ConspiracyCluster>('all');
  const [selectedId, setSelectedId] = useState<string>('caller');

  const visibleNodes = useMemo(() => {
    if (cluster === 'all') return CONSPIRACY_NODES;
    return CONSPIRACY_NODES.filter(
      (n) => n.cluster === 'center' || n.cluster === cluster
    );
  }, [cluster]);

  const visibleNodeIds = useMemo(
    () => new Set(visibleNodes.map((n) => n.id)),
    [visibleNodes]
  );

  const visibleEdges = useMemo(() => {
    return CONSPIRACY_EDGES.filter(
      (e) =>
        visibleNodeIds.has(e.from) &&
        visibleNodeIds.has(e.to) &&
        (cluster === 'all' || e.cluster === cluster)
    );
  }, [cluster, visibleNodeIds]);

  const selectedNode =
    visibleNodes.find((n) => n.id === selectedId) ??
    visibleNodes.find((n) => n.id === 'eva') ??
    CONSPIRACY_NODES[0];

  const connectedEdges = useMemo(() => {
    return visibleEdges.filter(
      (e) => e.from === selectedNode.id || e.to === selectedNode.id
    );
  }, [visibleEdges, selectedNode.id]);

  const getNodeById = (id: string) =>
    CONSPIRACY_NODES.find((n) => n.id === id);

  return (
    <section id="bloodline-web" className="py-8 lg:py-10">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
              Depth 03 · Azalin Rex’s Field Chart · Bloodlines, Covens & Conspiracies
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F2ECE1] sm:text-4xl">
              The Web Around Tser Pool
            </h1>
            <p className="mt-2 text-base leading-relaxed text-[#4B453F] dark:text-[#B8AFA3]">
              Inspect how an incubus, a lich-king’s spy, a half-fiend Darklord, two primordial
              hags, and King Barov’s royal house all converge on one fortune-teller.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter conspiracy web by continuity cluster"
            className="flex flex-wrap items-center gap-1 border border-[#D6CEBE] dark:border-[#2E2926] bg-[#EFECE5] dark:bg-[#1B1816] p-1"
          >
            {CLUSTER_TABS.map((tab) => {
              const active = cluster === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCluster(tab.id)}
                  className={`min-h-[40px] px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1C1917] text-[#F8F5EE] dark:bg-[#EBE5DA] dark:text-[#141210]'
                      : 'text-[#4B453F] hover:text-[#1C1917] dark:text-[#ACA397] dark:hover:text-[#F2ECE1]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Interactive SVG Web */}
          <div className="lg:col-span-8 flex flex-col border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F2EEE6] dark:bg-[#181513] p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD5C7] dark:border-[#2A2522] pb-3 text-[11px] font-mono-tabular text-[#575049] dark:text-[#A39A8E]">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-2">
                  <svg width="24" height="6" aria-hidden="true">
                    <line x1="0" y1="3" x2="24" y2="3" stroke="#8C1D24" strokeWidth="1.75" />
                  </svg>
                  Bloodline
                </span>
                <span className="inline-flex items-center gap-2">
                  <svg width="24" height="6" aria-hidden="true">
                    <line
                      x1="0"
                      y1="3"
                      x2="24"
                      y2="3"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeDasharray="5 3"
                    />
                  </svg>
                  Conspiracy / Fate
                </span>
                <span className="inline-flex items-center gap-2">
                  <svg width="24" height="6" aria-hidden="true">
                    <line
                      x1="0"
                      y1="3"
                      x2="24"
                      y2="3"
                      stroke="#1B4332"
                      strokeWidth="1.75"
                      strokeDasharray="2 3"
                    />
                  </svg>
                  Pact / Fane Coven
                </span>
              </div>
              <span>Click any figure to inspect</span>
            </div>

            <div className="mt-4 flex-1 flex items-center justify-center overflow-x-auto">
              <svg
                viewBox="0 0 840 465"
                className="w-full min-w-[600px] h-auto"
                role="img"
                aria-label="Relationship web connecting Madam Eva to key figures across Ravenloft editions"
              >
                {/* Faint cartographic rings centered on Eva */}
                <circle
                  cx="420"
                  cy="230"
                  r="115"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.75"
                  strokeDasharray="2 6"
                  className="text-[#D2C9B8] dark:text-[#2D2824]"
                />
                <circle
                  cx="420"
                  cy="230"
                  r="205"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.75"
                  strokeDasharray="2 6"
                  className="text-[#D2C9B8] dark:text-[#2D2824]"
                />

                {/* Relationship Edges */}
                {visibleEdges.map((edge, i) => {
                  const fromNode = getNodeById(edge.from);
                  const toNode = getNodeById(edge.to);
                  if (!fromNode || !toNode) return null;

                  const isHighlighted =
                    edge.from === selectedNode.id || edge.to === selectedNode.id;

                  const strokeDash =
                    edge.relationType === 'conspiracy'
                      ? '6 4'
                      : edge.relationType === 'pact'
                      ? '2 4'
                      : undefined;

                  const strokeClass =
                    edge.relationType === 'bloodline'
                      ? isHighlighted
                        ? 'stroke-[#8C1D24] dark:stroke-[#E07A6B]'
                        : 'stroke-[#8C1D24]/45 dark:stroke-[#E07A6B]/35'
                      : edge.relationType === 'pact'
                      ? isHighlighted
                        ? 'stroke-[#1B4332] dark:stroke-[#7BB092]'
                        : 'stroke-[#1B4332]/45 dark:stroke-[#7BB092]/35'
                      : isHighlighted
                      ? 'stroke-[#1C1917] dark:stroke-[#EBE5DA]'
                      : 'stroke-[#8C8378]/50 dark:stroke-[#6A625A]/50';

                  return (
                    <line
                      key={`${edge.from}-${edge.to}-${i}`}
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      strokeWidth={isHighlighted ? 2.1 : 1.15}
                      strokeDasharray={strokeDash}
                      className={`${strokeClass} transition-opacity duration-150`}
                    />
                  );
                })}

                {/* Figure Nodes */}
                {visibleNodes.map((node) => {
                  const isSelected = node.id === selectedNode.id;
                  const isCenter = node.id === 'eva';
                  const isConnected = connectedEdges.some(
                    (e) => e.from === node.id || e.to === node.id
                  );

                  return (
                    <g
                      key={node.id}
                      onClick={() => setSelectedId(node.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(node.id);
                        }
                      }}
                      className="cursor-pointer"
                      aria-label={`Inspect ${node.name}, ${node.role}`}
                    >
                      {isSelected && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isCenter ? 26 : 19}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          className="text-[#8C1D24] dark:text-[#D98A7A]"
                        />
                      )}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isCenter ? 19 : 12}
                        className={
                          isCenter
                            ? 'fill-[#8C1D24] dark:fill-[#B83B3B]'
                            : isSelected
                            ? 'fill-[#1C1917] dark:fill-[#F2ECE1]'
                            : isConnected
                            ? 'fill-[#4B453F] dark:fill-[#B5ABA0]'
                            : 'fill-[#9A9084] dark:fill-[#575049]'
                        }
                      />
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isCenter ? 6 : 3.5}
                        className={
                          isSelected && !isCenter
                            ? 'fill-[#F8F5EE] dark:fill-[#141210]'
                            : 'fill-[#F8F5EE] dark:fill-[#1A1614]'
                        }
                      />
                      <text
                        x={node.x}
                        y={node.y + (isCenter ? 36 : 27)}
                        textAnchor="middle"
                        className={`text-[12px] font-serif ${
                          isSelected || isCenter
                            ? 'fill-[#1C1917] dark:fill-[#F5EFE6] font-semibold'
                            : 'fill-[#3D3732] dark:fill-[#C8BFB3]'
                        }`}
                      >
                        {node.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Selected Figure Dossier Sidebar */}
          <aside className="lg:col-span-4 flex flex-col justify-between border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F8F5EE] dark:bg-[#131110] p-6">
            <div>
              <p className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                {selectedNode.edition}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                {selectedNode.name}
              </h3>
              <p className="mt-0.5 text-sm italic text-[#8C1D24] dark:text-[#D98A7A]">
                {selectedNode.role}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#292524] dark:text-[#DDD6CA]">
                {selectedNode.summary}
              </p>

              <div className="mt-5 border-t border-[#E2DACB] dark:border-[#272320] pt-4">
                <p className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                  Link to Madam Eva
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#3D3732] dark:text-[#CFC7BB]">
                  {selectedNode.connectionToEva}
                </p>
              </div>

              <div className="mt-5 border-t border-[#E2DACB] dark:border-[#272320] pt-4">
                <p className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                  Connected Threads ({connectedEdges.length})
                </p>
                <ul className="mt-2.5 space-y-2">
                  {connectedEdges.map((edge, idx) => {
                    const otherId =
                      edge.from === selectedNode.id ? edge.to : edge.from;
                    const otherNode = getNodeById(otherId);
                    if (!otherNode) return null;

                    return (
                      <li key={`${otherId}-${idx}`}>
                        <button
                          type="button"
                          onClick={() => setSelectedId(otherId)}
                          className="w-full text-left border border-[#E2DACB] dark:border-[#272320] px-3 py-2 text-xs transition-colors hover:border-[#8C1D24] dark:hover:border-[#D98A7A] cursor-pointer"
                        >
                          <span className="font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                            {otherNode.name}
                          </span>
                          <span className="mx-1.5 text-[#8C8378]" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-[#575049] dark:text-[#A89F93]">
                            {edge.label}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="mt-6 border-t border-[#E2DACB] dark:border-[#272320] pt-3 space-y-3">
              <p className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                Source: {selectedNode.canonicalCitation}
              </p>
              {onDiveToChamber && (
                <button
                  type="button"
                  onClick={() => onDiveToChamber('matrix')}
                  className="inline-flex w-full min-h-[40px] items-center justify-center gap-2 bg-[#8C1D24] px-4 py-2 text-xs font-medium text-[#FBF9F5] transition-colors hover:bg-[#70161C] dark:bg-[#B83B3B] dark:hover:bg-[#9E2E2E] cursor-pointer"
                >
                  Compare Editions in Matrix
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
