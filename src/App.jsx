import { useState } from 'react';

const DumbbellPhysicsSimulation = () => {
  const [elbowAngle, setElbowAngle] = useState(90);
  const [dumbbellMass, setDumbbellMass] = useState(10);

  // Constants
  const g = 9.81; // gravity (m/s^2)
  const forearmLength = 150; // pixels
  const upperArmLength = 120; // pixels
  const shoulderX = 400;
  const shoulderY = 200;

  // Calculate positions
  const elbowX = shoulderX + upperArmLength * Math.cos((180 - 135) * Math.PI / 180);
  const elbowY = shoulderY + upperArmLength * Math.sin((180 - 135) * Math.PI / 180);
  
  const forearmAngle = 145 - elbowAngle;
  const handX = elbowX + forearmLength * Math.cos(forearmAngle * Math.PI / 180);
  const handY = elbowY + forearmLength * Math.sin(forearmAngle * Math.PI / 180);

  // Physics calculations
  const weightForce = dumbbellMass * g; // Weight in Newtons
  const forearmAngleRad = forearmAngle * Math.PI / 180;
  
  // Distance from elbow to hand (moment arm for weight)
  const horizontalDistance = Math.abs(handX - elbowX);
  const verticalDistance = handY - elbowY;
  
  // Torque due to weight (about elbow joint)
  const weightTorque = weightForce * horizontalDistance / 10; // Scaled for display
  
  // Bicep force (simplified - assumes bicep acts at 45 degrees to forearm)
  const bicepInsertionDist = 30; // Distance from elbow to bicep insertion (scaled)
  const bicepAngle = forearmAngleRad - Math.PI / 4; // 45 degrees from forearm
  
  // Calculate required bicep force to balance torque
  const bicepForce = weightTorque / (bicepInsertionDist * Math.sin(Math.PI / 4) / 10);
  
  // Joint reaction force at elbow
  const jointForceX = bicepForce * Math.cos(bicepAngle);
  const jointForceY = bicepForce * Math.sin(bicepAngle) - weightForce;

  // Scale factors for force vectors
  const forceScale = 2;

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Free Body Diagram: Arm Holding Dumbbell</h1>
        <p className="text-slate-600 mb-6">Adjust the elbow angle and dumbbell mass to see how forces change</p>
        
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <svg width="800" height="500" className="border border-slate-200 rounded-lg bg-slate-50">
            {/* Upper arm */}
            <line
              x1={shoulderX}
              y1={shoulderY}
              x2={elbowX}
              y2={elbowY}
              stroke="#4a5568"
              strokeWidth="12"
              strokeLinecap="round"
            />
            
            {/* Forearm */}
            <line
              x1={elbowX}
              y1={elbowY}
              x2={handX}
              y2={handY}
              stroke="#4a5568"
              strokeWidth="10"
              strokeLinecap="round"
            />
            
            {/* Dumbbell */}
            <circle cx={handX} cy={handY} r={8 + dumbbellMass / 3} fill="#1e293b" />
            <rect
              x={handX - 15}
              y={handY - 4}
              width="30"
              height="8"
              fill="#334155"
              rx="2"
            />
            
            {/* Joints */}
            <circle cx={shoulderX} cy={shoulderY} r="8" fill="#64748b" stroke="#334155" strokeWidth="2" />
            <circle cx={elbowX} cy={elbowY} r="8" fill="#64748b" stroke="#334155" strokeWidth="2" />
            <circle cx={handX} cy={handY} r="6" fill="#64748b" stroke="#334155" strokeWidth="2" />
            
            {/* Arrow markers */}
            <defs>
              <marker id="arrowRed" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="#dc2626" />
              </marker>
              <marker id="arrowBlue" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="#2563eb" />
              </marker>
              <marker id="arrowGreen" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="#16a34a" />
              </marker>
              <marker id="arrowPurple" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="#9333ea" />
              </marker>
            </defs>
            
            {/* Weight Force */}
            <line
              x1={handX}
              y1={handY}
              x2={handX}
              y2={handY + weightForce * forceScale}
              stroke="#dc2626"
              strokeWidth="3"
              markerEnd="url(#arrowRed)"
            />
            <text x={handX + 15} y={handY + weightForce * forceScale / 2} fill="#dc2626" fontSize="14" fontWeight="600">
              Fg = {weightForce.toFixed(1)} N
            </text>
            
            {/* Bicep Force */}
            <line
              x1={elbowX + 30 * Math.cos(forearmAngleRad)}
              y1={elbowY + 30 * Math.sin(forearmAngleRad)}
              x2={elbowX + 30 * Math.cos(forearmAngleRad) + bicepForce * forceScale * Math.cos(bicepAngle) / 10}
              y2={elbowY + 30 * Math.sin(forearmAngleRad) + bicepForce * forceScale * Math.sin(bicepAngle) / 10}
              stroke="#2563eb"
              strokeWidth="3"
              markerEnd="url(#arrowBlue)"
            />
            <text
              x={elbowX + 30 * Math.cos(forearmAngleRad) + bicepForce * forceScale * Math.cos(bicepAngle) / 20}
              y={elbowY + 30 * Math.sin(forearmAngleRad) + bicepForce * forceScale * Math.sin(bicepAngle) / 20 - 10}
              fill="#2563eb"
              fontSize="14"
              fontWeight="600"
            >
              Fbicep = {bicepForce.toFixed(1)} N
            </text>
            
            {/* Joint Reaction Force at Elbow */}
            <line
              x1={elbowX}
              y1={elbowY}
              x2={elbowX - jointForceX * forceScale / 10}
              y2={elbowY - jointForceY * forceScale / 10}
              stroke="#16a34a"
              strokeWidth="3"
              markerEnd="url(#arrowGreen)"
            />
            <text
              x={elbowX - jointForceX * forceScale / 20 - 60}
              y={elbowY - jointForceY * forceScale / 20}
              fill="#16a34a"
              fontSize="14"
              fontWeight="600"
            >
              Fjoint = {Math.sqrt(jointForceX**2 + jointForceY**2).toFixed(1)} N
            </text>
            
            {/* Angle arc at elbow */}
            <path
              d={`M ${elbowX + 30} ${elbowY} 
                  A 30 30 0 0 ${elbowAngle > 90 ? 1 : 0} 
                  ${elbowX + 30 * Math.cos(forearmAngleRad)} ${elbowY + 30 * Math.sin(forearmAngleRad)}`}
              stroke="#9333ea"
              strokeWidth="2"
              fill="none"
            />
            <text x={elbowX + 40} y={elbowY + 15} fill="#9333ea" fontSize="14" fontWeight="600">
              {elbowAngle}°
            </text>
            
            {/* Labels */}
            <text x={shoulderX - 60} y={shoulderY + 5} fill="#334155" fontSize="14" fontWeight="500">Shoulder</text>
            <text x={elbowX - 50} y={elbowY - 15} fill="#334155" fontSize="14" fontWeight="500">Elbow</text>
            <text x={handX - 30} y={handY + 35} fill="#334155" fontSize="14" fontWeight="500">Hand</text>
          </svg>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Elbow Angle Control */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <label className="block text-lg font-semibold text-slate-700 mb-3">
              Elbow Angle: {elbowAngle}°
            </label>
            <input
              type="range"
              value={elbowAngle}
              onChange={(e) => setElbowAngle(Number(e.target.value))}
              min="30"
              max="170"
              step="1"
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-600 mb-2"
            />
            <p className="text-sm text-slate-500">Range: 30° (bent) to 170° (straight)</p>
          </div>

          {/* Dumbbell Mass Control */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <label className="block text-lg font-semibold text-slate-700 mb-3">
              Dumbbell Mass: {dumbbellMass} kg
            </label>
            <input
              type="range"
              value={dumbbellMass}
              onChange={(e) => setDumbbellMass(Number(e.target.value))}
              min="1"
              max="30"
              step="0.5"
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-600 mb-2"
            />
            <p className="text-sm text-slate-500">Range: 1 kg to 30 kg</p>
          </div>
        </div>

        {/* Force Summary */}
        <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Force Analysis</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-red-50 rounded-lg border-2 border-red-200">
              <p className="font-semibold text-red-700">Gravitational Force</p>
              <p className="text-2xl font-bold text-red-600">{weightForce.toFixed(1)} N</p>
              <p className="text-sm text-slate-600 mt-1">Acts downward on dumbbell</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
              <p className="font-semibold text-blue-700">Bicep Muscle Force</p>
              <p className="text-2xl font-bold text-blue-600">{bicepForce.toFixed(1)} N</p>
              <p className="text-sm text-slate-600 mt-1">Pulls forearm upward</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
              <p className="font-semibold text-green-700">Elbow Joint Force</p>
              <p className="text-2xl font-bold text-green-600">{Math.sqrt(jointForceX**2 + jointForceY**2).toFixed(1)} N</p>
              <p className="text-sm text-slate-600 mt-1">Reaction at elbow joint</p>
            </div>
          </div>
          
          <div className="mt-4 p-4 bg-slate-50 rounded-lg">
            <p className="text-sm text-slate-700">
              <strong>Torque about elbow:</strong> {weightTorque.toFixed(1)} N⋅m (clockwise) — The bicep must generate equal counter-torque to maintain equilibrium.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DumbbellPhysicsSimulation;