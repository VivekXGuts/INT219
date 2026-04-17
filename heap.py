import heapq
from typing import Dict, Any, List, Tuple
INF = float('inf')

def reconstruct_path(came_from: Dict[Any, Any], goal: Any) -> List[Any]:
    path = []
    current = goal
    while current is not None:
        path.append(current)
        current = came_from.get(current)
    path.reverse()
    return path

def a_star(graph: Dict[Any, Dict[Any, float]],
           heuristic: Dict[Any, float],
           start: Any,
           goal: Any) -> Tuple[List[Any] | None, float]:
    """
    graph: adjacency dict {node: {neighbor: cost, ...}, ...}
    heuristic: dict of estimated costs to goal (default 0 if missing)
    Returns (path, cost) or (None, inf) if no path found.
    """
    g_score = {start: 0}
    f_score = {start: heuristic.get(start, 0)}
    open_set = []
    heapq.heappush(open_set, (f_score[start], start))

    while open_set:
        current_f, current = heapq.heappop(open_set)

        # Skip outdated entries
        if current_f > f_score.get(current, INF):
            continue

        if current == goal:
            return reconstruct_path(came_from := locals().get('came_from', {}), current), g_score[current]

        # ensure came_from exists
        if 'came_from' not in locals():
            came_from = {}

        for neighbor, cost in graph.get(current, {}).items():
            tentative_g = g_score[current] + cost
            if tentative_g < g_score.get(neighbor, INF):
                came_from[neighbor] = current
                g_score[neighbor] = tentative_g
                f_score[neighbor] = tentative_g + heuristic.get(neighbor, 0)
                heapq.heappush(open_set, (f_score[neighbor], neighbor))

    return None, INF