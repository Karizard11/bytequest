import {unit} from "./series-unit"

const batches=[
 [[1,2,3,4],[3,5,7,9],1,0],
 [[-2,0,2],[1,3,5],.5,1],
 [[0,1,2,3,4],[5,4,3,2,1],-1,4],
 [[1,3,5,7],[0,2,4,6],2,-1]
]
const base=`import numpy as np
a,y,w,b=x
a=np.asarray(a,dtype=float).reshape(-1,1)
y=np.asarray(y,dtype=float).reshape(-1,1)`
const forward=base+'\np=a*w+b\ne=p-y'
const grad=forward+'\ndw=2*(a*e).mean()\ndb=2*e.mean()'
const update=grad+'\nu=w-.01*dw\nv=b-.01*db'
const lens=(title,samples=batches)=> (idea,pre,rows)=>unit(idea,samples,pre,rows,{runtime:"science",chart:true,
 intro:"Build on your computer · "+title+". The offline lab runs the numerical step in NumPy. "+(samples===batches?"x gives [feature list, target list, weight, bias]. Use one column per batch and flatten reported series unless instructed otherwise.":"x gives [training losses, validation losses] by epoch, starting at zero.")+" Export for a native model and tests."})
const torch=lens("PyTorch")
const torchBank=[
 torch("A batch of N scalar features has shape [N, 1]. Pairing it with a flat target can silently create an N by N error grid. Reshape both columns before subtraction.",base,`batch shape as a list|list(a.shape)
targets as nested one-column rows|y.tolist()
number of elements after a correct paired subtraction|(a-y).size
number after broadcasting a column against a flat target|(a-y.ravel()).size`),
 torch("Linear(1,1) applies one shared weight and one bias to every row. The first dimension still counts examples.",forward,`predictions in batch order|p.ravel().tolist()
prediction before adding bias for the first feature|float(a[0,0]*w)
prediction for input zero|b
output shape as a list|list(p.shape)`),
 torch("PyTorch accumulates gradients across backward calls until cleared. For mean squared error the bias gradient is twice the mean signed error. Simulate two identical calls without a step.",grad,`bias gradient after one call|db
bias gradient after two calls without zeroing|2*db
weight gradient after clearing then calling backward once|dw
weight gradient after twice accumulating the same batch|2*dw`),
 torch("Reduction determines how batch size affects loss. Compare squared error summed over every example with the per-example mean.",forward,`signed errors as prediction minus target|e.ravel().tolist()
per-example squared errors|(e**2).ravel().tolist()
summed loss|(e**2).sum()
mean squared error|(e**2).mean()`),
 torch("Backpropagation through p = w*a+b multiplies the output derivative by a for the weight and one for the bias. Divide each contribution by the batch size.",grad,`output gradients per example for mean squared error|(2*e/len(a)).ravel().tolist()
per-example weight gradient contributions|(2*a*e/len(a)).ravel().tolist()
full weight gradient|dw
full bias gradient|db`),
 torch("One SGD step subtracts 0.01 times each gradient. Compute both gradients before changing either parameter. Use mean squared error.",update,`new weight|u
new bias|v
new predictions|(u*a+v).ravel().tolist()
new mean squared error|((u*a+v-y)**2).mean()`),
 torch("A data loader with batch size two and no shuffle may produce a smaller last batch. Dropping that batch changes the sample count.",base+'\nchunks=[a[i:i+2] for i in range(0,len(a),2)]',`sizes of all batches|[len(c) for c in chunks]
number of full batches|len(a)//2
first feature from each batch|[float(c[0,0]) for c in chunks]
number of discarded rows if drop_last is true|len(a)%2`),
 torch("Evaluation without gradients can still calculate errors. Hold out the final two examples and use the supplied parameters without fitting again.",forward+'\ntail=e[-2:]',`held-out predictions|p[-2:].ravel().tolist()
held-out absolute errors|abs(tail).ravel().tolist()
held-out mean absolute error|abs(tail).mean()
number of held-out errors strictly above one|int((abs(tail)>1).sum())`),
 torch("A Linear layer state dictionary stores a matrix for weight and a vector for bias. Reload a snapshot rather than retaining a mutable reference.",base+`
state = { "weight": [[w]], "bias": [b] }
saved=state["weight"][0][0]*a+state["bias"][0]`,`state dictionary with weight and bias|state
saved prediction at the first row|saved[0,0]
prediction there with weight increased by one and bias unchanged|saved[0,0]+a[0,0]
all predictions after restoring the original snapshot|saved.ravel().tolist()`),
 torch("Keep the last row for evaluation. Use all earlier rows for one simultaneous SGD step of size 0.01 on mean squared error. Evaluate the unseen example once.",forward+`
u=w-.02*(a[:-1]*e[:-1]).mean()
v=b-.02*e[:-1].mean()
out=u*a[-1,0]+v`,`training sample count|len(a)-1
updated pair of weight and bias|[u,v]
held-out prediction|out
absolute held-out error|abs(out-y[-1,0])`)
]
const keras=lens("TensorFlow and Keras")
const curves=lens("TensorFlow and Keras",[
 [[5,3,2,1],[4,2,3,4]],[[4,3,3],[5,3,3]],[[10,8,6,4,2],[8,7,5,4,3]],[[6,4,2,1,0],[7,3,3,4,6]]
])
const kerasBank=[
 keras("Dense layers expect one row per example. The input shape (1,) excludes the batch dimension. Keep each label aligned when slicing.",base,`number of examples|len(a)
shape excluding batch as a list|list(a.shape[1:])
last paired row as feature then target|[a[-1,0],y[-1,0]]
all feature-target rows side by side|np.concatenate([a,y],axis=1).tolist()`),
 keras("One Dense unit emits one scalar per row. Compare a linear output with a ReLU output that clips negative predictions to zero.",forward,`linear output as one-column rows|p.tolist()
ReLU output as a flat list|np.maximum(p,0).ravel().tolist()
number of values below zero before activation|int((p<0).sum())
largest activated prediction|np.maximum(p,0).max()`),
 keras("Mean absolute error counts distance directly. Mean squared error amplifies large mistakes. Compare both on exactly the same points.",forward,`absolute errors|abs(e).ravel().tolist()
mean absolute error|abs(e).mean()
mean squared error|(e**2).mean()
root mean squared error|np.sqrt((e**2).mean())`),
 keras("Model fit repeats a training step. Simulate two full-batch epochs of SGD with learning rate 0.01, tracking the loss just before each update.",base+`
history=[]
for epoch in range(2):
    e=a*w+b-y
    history.append((e**2).mean())
    w,b=w-.02*(a*e).mean(),b-.02*e.mean()`,`loss history before updates|history
weight after both epochs|w
bias after both epochs|b
predictions after both epochs|(a*w+b).ravel().tolist()`),
 keras("Dropout is off at inference. Compare an unmodified linear output to one training pass with a fixed demonstration mask. Double even-index outputs and zero odd-index outputs.",forward+'\ntrain=p.ravel()*np.where(np.arange(len(p))%2==0,2,0)',`inference outputs|p.ravel().tolist()
masked training outputs|train.tolist()
training mean with the mask|train.mean()
mean absolute difference between the passes|abs(train-p.ravel()).mean()`),
 keras("Reserve the last third of a time-ordered batch for validation, rounding the validation size up. Estimate the training average without future rows.",base+'\ncut=2*len(a)//3',`first validation index|cut
training feature sequence|a[:cut].ravel().tolist()
validation target sequence|y[cut:].ravel().tolist()
mean target from training only|y[:cut].mean()`),
 curves("History stores losses in epoch order. A widening gap can warn that improving the training loss no longer improves validation.",'train,val=x\ngaps=[v-t for t,v in zip(train,val)]',`validation minus training loss at each epoch|gaps
first epoch with the lowest validation loss|val.index(min(val))
largest signed gap|max(gaps)
number of strict rises in validation loss|sum(b>a for a,b in zip(val,val[1:]))`),
 curves("Stop after two consecutive epochs without strict validation improvement. Treat a tie as no improvement. Keep the earliest best epoch.",`_,val=x
best=0
stop=None
for i in range(1,len(val)):
    if val[i]<val[best]:best=i
    if i-best>=2:
        stop=i
        break`,`stopping epoch or None|stop
best epoch seen by that point|best
restored validation loss|val[best]
number of epochs actually run|len(val) if stop is None else stop+1`),
 keras("A one-unit Dense layer reloads a kernel of shape [1,1] and a bias of shape [1]. Compare the saved prediction with one made after accidentally resetting the bias.",forward,`kernel matrix|[[w]]
bias vector|[b]
reloaded predictions|p.ravel().tolist()
absolute change at the last feature if the bias is reset to zero|abs(b)`),
 keras("Compare the trained Dense predictor with a persistence baseline. For every row after the first, persistence predicts the previous observed target. Promote only if model MAE is strictly smaller.",forward+`
baseline=y[:-1]
old=abs(baseline-y[1:]).mean()
new=abs(e[1:]).mean()`,`persistence predictions|baseline.ravel().tolist()
persistence MAE|old
model MAE on the same rows|new
whether to promote|bool(new<old)`)
]
export const modelBanks={studio18:torchBank,studio19:kerasBank}
