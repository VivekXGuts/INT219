from collections import deque
GOAL_STATE = (1, 2, 3,
              4, 5, 6,
              7, 8, 0)

def get_neighbors(state):
    neighbors = []
    index = state.index(0)
    row, col = index // 3, index % 3
    moves = [(-1, 0), (1, 0), (0, -1), (0, 1)]
    for dr, dc in moves:
        new_row, new_col = row + dr, col + dc
        if 0 <= new_row < 3 and 0 <= new_col < 3:
            new_index = new_row * 3 + new_col
            new_state = list(state)
            new_state[index], new_state[new_index] = new_state[new_index], new_state[index]
            neighbors.append(tuple(new_state))
    return neighbors

def bfs(start_state):
    queue = deque([(start_state, [])])
    visited = set()

    while queue:
        current_state, path = queue.popleft()

        if current_state == GOAL_STATE:
            return path + [current_state]

        if current_state in visited:
            continue
        visited.add(current_state)

        for neighbor in get_neighbors(current_state):
            if neighbor not in visited:
                queue.append((neighbor, path + [current_state]))
    return None

def print_solution(solution):
    for step, state in enumerate(solution):
        print(f"\nStep {step}:")
        for i in range(0, 9, 3):
            print(state[i:i+3])

initial_state = (1, 2, 3,
                 4, 0, 6,
                 7, 5, 8)
solution = bfs(initial_state)
if solution:
    print_solution(solution)
else:
    print("No solution found")
