from collections import deque
def water_jug_bfs():
    jug1,jug2=4,3
    goal=2
    visited=set()
    queue=deque()

    queue.append((0,0))
    visited.add((0,0))

    while queue:
        x,y=queue.popleft()
        print((x,y))

        if x==goal or y==goal:
            print("Goal reached")
            return 
        next_states =[
            (4,y),
            (x,3),
            (0,y),
            (x,0),
            (x-min(x,3-y), y+min(x,3-y)),
            (x+min(y,4-x), y-min(y,4-x))
        ]    
        for state in next_states:
            if state not in visited:
                visited.add(state)
                queue.append(state)

water_jug_bfs()