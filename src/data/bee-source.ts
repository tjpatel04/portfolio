// Verbatim from github.com/tjpatel04/Flying-Bees, beeproject.py
export const beeSource = `#main function for the movement of the helper bees
def helperBeeTargets(self,app):
    #best template is used to keep track of which flower the bee 
    #should intend to move towards
    bestFlowerDistance=None
    if self.intendedMovement!=None:
        if (self.intendedMovement.gathered==True or 
            self.intendedMovement.y<15):
            self.intendedMovement=None
    for flower in app.flowers:
        if ((not flower.gathered and flower.pollinator==True) or 
            (not flower.gathered and flower.color in self.pollen)):
            bestTargetDistance=distance(self.x,flower.x,self.y,flower.y)
            if (bestFlowerDistance==None or 
                bestTargetDistance<bestFlowerDistance):
                bestFlowerDistance=bestTargetDistance
                self.intendedMovement=flower`;
